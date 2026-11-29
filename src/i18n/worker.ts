import { englishMessages } from "./messages";

type TranslationCache = {
  get(key: string): Promise<string | null>;
  put(
    key: string,
    value: string,
    options: { expirationTtl: number }
  ): Promise<void>;
};

type WorkerEnv = {
  GOOGLE_TRANSLATE_API_KEY: string;
  TRANSLATION_CACHE: TranslationCache;
};

type ProtectedMessage = {
  key: keyof typeof englishMessages;
  text: string;
  placeholders: string[];
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8",
};

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: corsHeaders,
  });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const protectPlaceholders = (
  key: keyof typeof englishMessages,
  source: string
): ProtectedMessage => {
  const placeholders: string[] = [];
  const text = source.replace(/\{([a-zA-Z0-9_]+)\}/g, (_match, name: string) => {
    const index = placeholders.push(name) - 1;
    return `KSPOTVAR${index}END`;
  });

  return { key, text, placeholders };
};

const restorePlaceholders = (
  translated: string,
  placeholders: string[]
): string => {
  let result = translated;

  placeholders.forEach((name, index) => {
    const token = `KSPOTVAR${index}END`;
    if (!result.toUpperCase().includes(token)) {
      throw new Error("The translation response omitted a text placeholder.");
    }

    result = result.replace(
      new RegExp(token, "gi"),
      `{${name}}`
    );
  });

  return result;
};

const translateCatalog = async (
  targetLanguage: string,
  apiKey: string
): Promise<Record<keyof typeof englishMessages, string>> => {
  const entries = Object.entries(englishMessages) as [
    keyof typeof englishMessages,
    string,
  ][];
  const translatedMessages: Partial<
    Record<keyof typeof englishMessages, string>
  > = {};
  const endpoint = new URL(
    "https://translation.googleapis.com/language/translate/v2"
  );
  endpoint.searchParams.set("key", apiKey);

  for (let offset = 0; offset < entries.length; offset += 128) {
    const batch = entries
      .slice(offset, offset + 128)
      .map(([key, text]) => protectPlaceholders(key, text));
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: batch.map((item) => item.text),
        source: "en",
        target: targetLanguage,
        format: "text",
      }),
    });

    if (!response.ok) {
      console.error("Google Translation API request failed.", response.status);
      throw new Error(
        response.status === 400
          ? "The translation provider does not support this language."
          : "The translation provider request failed."
      );
    }

    const payload: unknown = await response.json();
    if (
      !isRecord(payload) ||
      !isRecord(payload.data) ||
      !Array.isArray(payload.data.translations) ||
      payload.data.translations.length !== batch.length
    ) {
      throw new Error("The translation provider returned an invalid response.");
    }

    for (const [index, item] of batch.entries()) {
      const result: unknown = payload.data.translations[index];
      if (!isRecord(result) || typeof result.translatedText !== "string") {
        throw new Error("The translation provider returned invalid text.");
      }

      translatedMessages[item.key] = restorePlaceholders(
        result.translatedText,
        item.placeholders
      );
    }
  }

  if (Object.keys(translatedMessages).length !== entries.length) {
    throw new Error("The translation provider returned an incomplete catalog.");
  }

  return translatedMessages as Record<keyof typeof englishMessages, string>;
};

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST" || url.pathname !== "/translate") {
      return jsonResponse({ error: "Not found." }, 404);
    }

    let requestBody: unknown;
    try {
      requestBody = await request.json();
    } catch {
      return jsonResponse({ error: "Request body must be valid JSON." }, 400);
    }

    if (
      !isRecord(requestBody) ||
      typeof requestBody.targetLanguage !== "string" ||
      !/^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/.test(
        requestBody.targetLanguage
      )
    ) {
      return jsonResponse({ error: "A valid targetLanguage is required." }, 400);
    }

    const targetLanguage = requestBody.targetLanguage;
    if (targetLanguage.toLowerCase() === "en") {
      return jsonResponse({
        targetLanguage,
        translations: englishMessages,
      });
    }

    if (!env.GOOGLE_TRANSLATE_API_KEY) {
      console.error("Google Translation API key is not configured.");
      return jsonResponse(
        { error: "Translation service is not configured." },
        503
      );
    }

    const cacheKey = `catalog-v1:${targetLanguage.toLowerCase()}`;
    try {
      const cached = await env.TRANSLATION_CACHE.get(cacheKey);
      if (cached) {
        const cachedMessages: unknown = JSON.parse(cached);
        if (isRecord(cachedMessages)) {
          return jsonResponse({
            targetLanguage,
            translations: cachedMessages,
          });
        }
      }
    } catch (error) {
      console.warn("Could not read the translation cache.", error);
    }

    try {
      const translated = await translateCatalog(
        targetLanguage,
        env.GOOGLE_TRANSLATE_API_KEY
      );

      try {
        await env.TRANSLATION_CACHE.put(
          cacheKey,
          JSON.stringify(translated),
          { expirationTtl: 31_536_000 }
        );
      } catch (error) {
        console.warn("Could not store the translation cache.", error);
      }

      return jsonResponse({ targetLanguage, translations: translated });
    } catch (error) {
      console.error("Could not translate the KeySpot message catalog.", error);
      return jsonResponse(
        { error: "Translation is unavailable for this language right now." },
        502
      );
    }
  },
};
