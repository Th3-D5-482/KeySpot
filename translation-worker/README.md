# Dynamic language translations

The app uses bundled English, Spanish, French, German, and Japanese text first.
For other device languages, it requests a translation of the fixed app message
catalog from the Cloudflare Worker. The Worker keeps the Google API key private
and caches each language in Cloudflare KV.

This covers languages supported by Google Cloud Translation; no provider can
translate every language in existence. Unsupported languages or unavailable
network service fall back to English.

## Deploy the Worker

1. In Google Cloud, enable the Cloud Translation API, configure billing, and
   create an API key restricted to that API. Set an appropriate API quota and
   billing budget.
2. From the repository root, store the key as a Cloudflare Worker secret:

   ```sh
   npx wrangler secret put GOOGLE_TRANSLATE_API_KEY --config wrangler.jsonc
   ```

3. Deploy the Worker:

   ```sh
   npx wrangler deploy --config wrangler.jsonc
   ```

   Wrangler provisions the `TRANSLATION_CACHE` KV namespace on first deploy.
   The command prints a Worker URL ending in `.workers.dev`.

4. Create or update the root `.env.local` with the deployed endpoint:

   ```dotenv
   EXPO_PUBLIC_TRANSLATION_API_URL=https://keyspot-translation-api.<your-account>.workers.dev/translate
   ```

5. Restart Expo so the public endpoint URL is included in the app bundle.

The Worker endpoint only accepts a target language and always translates the
app's fixed catalog; it does not accept arbitrary text. The endpoint URL is
public, not a secret. Keep Google Cloud quotas and budgets enabled to limit
unexpected usage.
