const MIN_BPM = 50;
const MAX_BPM = 200;
const FRAME_RATE = 50;
const MIN_AUDIO_RMS = 0.00015;
const METER_CANDIDATES = [4, 3, 2, 5, 6] as const;

export type TempoAnalysisResult = {
  bpm: number;
  timeSignature: string;
  tempoConfidence: number;
  meterConfidence: number;
};

type TempoCandidate = {
  lag: number;
  score: number;
  correlation: number;
};

const correlationAtLag = (values: number[], lag: number) => {
  if (lag <= 0 || lag >= values.length) {
    return 0;
  }

  let product = 0;
  let leftPower = 0;
  let rightPower = 0;

  for (let index = 0; index + lag < values.length; index++) {
    const left = values[index];
    const right = values[index + lag];
    product += left * right;
    leftPower += left * left;
    rightPower += right * right;
  }

  const denominator = Math.sqrt(leftPower * rightPower);
  return denominator > 0 ? product / denominator : 0;
};

const onsetCoverageAtLag = (envelope: number[], lag: number) => {
  const totalOnsetEnergy = envelope.reduce((sum, value) => sum + value, 0);
  if (totalOnsetEnergy <= 0) {
    return 0;
  }

  let bestCoverage = 0;
  for (let phase = 0; phase < lag; phase++) {
    let capturedEnergy = 0;
    for (let beat = phase; beat < envelope.length; beat += lag) {
      capturedEnergy += Math.max(
        envelope[beat - 1] ?? 0,
        envelope[beat] ?? 0,
        envelope[beat + 1] ?? 0
      );
    }
    bestCoverage = Math.max(bestCoverage, capturedEnergy / totalOnsetEnergy);
  }

  return Math.min(1, bestCoverage);
};

const buildOnsetEnvelope = (buffers: Float32Array[], sampleRate: number) => {
  const sampleCount = buffers.reduce((total, buffer) => total + buffer.length, 0);
  if (sampleCount < sampleRate * 5) {
    return null;
  }

  const audio = new Float32Array(sampleCount);
  let audioOffset = 0;
  let totalPower = 0;

  for (const buffer of buffers) {
    audio.set(buffer, audioOffset);
    audioOffset += buffer.length;
    for (let index = 0; index < buffer.length; index++) {
      totalPower += buffer[index] * buffer[index];
    }
  }

  const rms = Math.sqrt(totalPower / sampleCount);
  if (rms < MIN_AUDIO_RMS) {
    return null;
  }

  const frameSize = Math.max(1, Math.round(sampleRate / FRAME_RATE));
  const lowAlpha = 1 - Math.exp((-2 * Math.PI * 180) / sampleRate);
  const midAlpha = 1 - Math.exp((-2 * Math.PI * 1600) / sampleRate);
  const highAlpha = 1 - Math.exp((-2 * Math.PI * 6500) / sampleRate);
  const energies: number[][] = [[], [], []];
  let low = 0;
  let mid = 0;
  let high = 0;
  let frameLowPower = 0;
  let frameMidPower = 0;
  let frameHighPower = 0;
  let frameSamples = 0;

  for (let index = 0; index < audio.length; index++) {
    const sample = audio[index];
    low += lowAlpha * (sample - low);
    mid += midAlpha * (sample - mid);
    high += highAlpha * (sample - high);

    const lowBand = low;
    const midBand = mid - low;
    const highBand = high - mid;
    frameLowPower += lowBand * lowBand;
    frameMidPower += midBand * midBand;
    frameHighPower += highBand * highBand;
    frameSamples++;

    if (frameSamples === frameSize || index === audio.length - 1) {
      energies[0].push(frameLowPower / frameSamples);
      energies[1].push(frameMidPower / frameSamples);
      energies[2].push(frameHighPower / frameSamples);
      frameLowPower = 0;
      frameMidPower = 0;
      frameHighPower = 0;
      frameSamples = 0;
    }
  }

  const onsetEnvelope = new Array<number>(energies[0].length).fill(0);
  const bandPeaks = energies.map((band) =>
    Math.max(...band.map((energy) => Math.sqrt(energy)))
  );
  const maxBandPeak = Math.max(...bandPeaks);

  for (const [bandIndex, band] of energies.entries()) {
    const bandRms = band.map((energy) => Math.sqrt(energy));
    const bandPeak = bandPeaks[bandIndex];
    if (bandPeak === 0) {
      continue;
    }

    for (let frame = 1; frame < bandRms.length; frame++) {
      onsetEnvelope[frame] +=
        Math.max(0, bandRms[frame] - bandRms[frame - 1]) /
        Math.sqrt(bandPeak * maxBandPeak);
    }
  }

  const smoothed = onsetEnvelope.map((_, index) => {
    let sum = 0;
    let weight = 0;
    for (let offset = -1; offset <= 1; offset++) {
      const sample = onsetEnvelope[index + offset];
      if (sample !== undefined) {
        const currentWeight = 2 - Math.abs(offset);
        sum += sample * currentWeight;
        weight += currentWeight;
      }
    }
    return sum / weight;
  });
  const mean = smoothed.reduce((sum, value) => sum + value, 0) / smoothed.length;
  const centered = smoothed.map((value) => value - mean);
  const variance = centered.reduce((sum, value) => sum + value * value, 0);

  if (variance < 1e-8) {
    return null;
  }

  return { onsetEnvelope: smoothed, centered };
};

const findTempo = (
  onsetEnvelope: number[],
  centered: number[]
): TempoCandidate | null => {
  const minLag = Math.floor((60 * FRAME_RATE) / MAX_BPM);
  const maxLag = Math.ceil((60 * FRAME_RATE) / MIN_BPM);
  let best: TempoCandidate | null = null;

  for (let lag = minLag; lag <= maxLag; lag++) {
    const correlation = correlationAtLag(centered, lag);
    const coverage = onsetCoverageAtLag(onsetEnvelope, lag);
    // Include longer-period support so a strong subdivision does not win as
    // often as the actual beat. Coverage supplies transient alignment while
    // autocorrelation checks that the pattern repeats across the recording.
    const doublePeriodSupport = correlationAtLag(centered, lag * 2);
    const score =
      coverage * 0.35 +
      Math.max(0, correlation) * 0.5 +
      Math.max(0, doublePeriodSupport) * 0.15;

    if (!best || score > best.score) {
      best = { lag, score, correlation };
    }
  }

  return best;
};

const refineLag = (centered: number[], lag: number) => {
  const previous = correlationAtLag(centered, lag - 1);
  const current = correlationAtLag(centered, lag);
  const next = correlationAtLag(centered, lag + 1);
  const denominator = previous - 2 * current + next;

  if (denominator >= 0 || denominator === 0) {
    return lag;
  }

  const offset = Math.max(
    -0.5,
    Math.min(0.5, 0.5 * (previous - next) / denominator)
  );
  return lag + offset;
};

const findBeatPhase = (envelope: number[], lag: number) => {
  let bestPhase = 0;
  let bestScore = -Infinity;

  for (let phase = 0; phase < lag; phase++) {
    let score = 0;
    let beats = 0;

    for (let beat = phase; beat < envelope.length; beat += lag) {
      score += Math.max(
        envelope[beat - 1] ?? 0,
        envelope[beat] ?? 0,
        envelope[beat + 1] ?? 0
      );
      beats++;
    }

    const normalizedScore = beats > 0 ? score / beats : 0;
    if (normalizedScore > bestScore) {
      bestScore = normalizedScore;
      bestPhase = phase;
    }
  }

  return bestPhase;
};

const estimateMeter = (envelope: number[], lag: number) => {
  const phase = findBeatPhase(envelope, lag);
  const beatStrengths: number[] = [];

  for (let beat = phase; beat < envelope.length; beat += lag) {
    beatStrengths.push(
      Math.max(
        envelope[beat - 1] ?? 0,
        envelope[beat] ?? 0,
        envelope[beat + 1] ?? 0
      )
    );
  }

  if (beatStrengths.length < 12) {
    return { timeSignature: "4/4", confidence: 0 };
  }

  const mean =
    beatStrengths.reduce((sum, value) => sum + value, 0) /
    beatStrengths.length;
  const centered = beatStrengths.map((value) => value - mean);
  const scores = METER_CANDIDATES.map((numerator) => ({
    numerator,
    score: correlationAtLag(centered, numerator),
  })).sort((left, right) => right.score - left.score);
  const [best, second] = scores;
  const confidence = Math.max(
    0,
    Math.min(95, Math.round((best.score - second.score) * 200))
  );

  return {
    timeSignature: confidence >= 20 ? `${best.numerator}/4` : "4/4",
    confidence: confidence >= 20 ? confidence : 0,
  };
};

export const analyzeTempoRecording = (
  buffers: Float32Array[],
  sampleRate: number
): TempoAnalysisResult | null => {
  if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
    return null;
  }

  const features = buildOnsetEnvelope(buffers, sampleRate);
  if (!features) {
    return null;
  }

  const tempo = findTempo(features.onsetEnvelope, features.centered);
  if (!tempo) {
    return null;
  }

  const tempoConfidence = Math.max(
    0,
    Math.min(99, Math.round(Math.max(0, tempo.correlation) * 100))
  );

  const refinedLag = refineLag(features.centered, tempo.lag);
  const meter = estimateMeter(features.onsetEnvelope, tempo.lag);

  return {
    bpm: Math.round((60 * FRAME_RATE) / refinedLag),
    timeSignature: meter.timeSignature,
    tempoConfidence,
    meterConfidence: meter.confidence,
  };
};
