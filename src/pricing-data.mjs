/**
 * Verified YWave (https://studio.imzyw.com) live credit pricing catalog (2026-12-28).
 * Synced directly from https://studio.imzyw.com/api/public/models (includes live 12h health metrics).
 * All prices are stored as exact integer micro-credits (1,000,000 = 1.00 Credit).
 */

export const SNAPSHOT_DATE = "2026-12-28";
export const MICRO_CREDIT = 1_000_000;
export const UTM_QUERY = "utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp";

export const PACKS = {
  starter: { label: "Starter Pack ($15 / 75 cr)", price_usd: 15, credits: 75, usd_per_credit_micro: 200_000 },
  creator: { label: "Creator Pack ($39 / 200 cr)", price_usd: 39, credits: 200, usd_per_credit_micro: 195_000 },
  studio: { label: "Studio Volume Pack ($89 / 480 cr)", price_usd: 89, credits: 480, usd_per_credit_micro: 185_417 },
};

export const PLATFORM_INFO = {
  name: "YWave",
  global_studio_url: `https://studio.imzyw.com/?${UTM_QUERY}`,
  global_api_key_url: `https://ai.gptyw.pro/video-api.html?${UTM_QUERY}`,
  english_tutorials_url: `https://gpt.imzyw.com/?${UTM_QUERY}`,
  telegram_bot_url: "https://t.me/YWaveStudioBot",
  z2u_escrow_store_url: "https://www.z2u.com/shop/ywshop",
  live_catalog_endpoint: "https://studio.imzyw.com/api/public/models",
  api_base_url: "https://studio.imzyw.com/api/open/v1",
  terms: {
    business_license_required: false,
    china_phone_required: false,
    monthly_subscription_required: false,
    credits_expire: false,
    failed_job_auto_refund: true,
    output_retention_hours: 24,
    prepaid_packs: [
      "Starter Pack: $15 -> 75 Credits ($0.200/cr)",
      "Creator Pack: $39 -> 200 Credits ($0.195/cr)",
      "Studio Volume Pack: $89 -> 480 Credits ($0.185/cr)",
    ],
    payment_methods: [
      "Credit/Debit Card & Apple Pay (Checkout on https://studio.imzyw.com)",
      "On-Chain USDT (+5% Bonus Credits, Web & @YWaveStudioBot 24/7 instant key delivery)",
      "Z2U Buyer-Protected Escrow ($8.99+ at https://www.z2u.com/shop/ywshop)",
    ],
  },
};

/**
 * Western / overseas cloud API reference rates in integer micro-USD per second.
 */
export const WESTERN_BENCHMARKS_USD_MICRO_PER_SEC = {
  "seedance-2.6": {
    provider: "Western Seedance APIs ($0.17–$0.23/s 720P; avg $0.20/s)",
    rates_by_resolution: {
      "480P": 140_000,
      "720P": 200_000,
    },
  },
  "seedance-2.5": {
    provider: "Western Seedance APIs ($0.17–$0.23/s 720P; avg $0.20/s)",
    rates_by_resolution: {
      "480P": 140_000,
      "720P": 200_000,
    },
  },
  happywan: {
    provider: "Overseas Cloud Video Ref (~$0.12/s 720P)",
    rates_by_resolution: {
      "480P": 80_000,
      "720P": 120_000,
      "1080P": 200_000,
    },
  },
  "pixverse-v7": {
    provider: "PixVerse Official 1080P Ref ($0.142/s)",
    rates_by_resolution: {
      "1080P": 142_000,
    },
  },
};

/**
 * Verified 2026-12-28 live model snapshot from https://studio.imzyw.com/api/public/models.
 */
export const VERIFIED_MODELS = [
  {
    id: "model-396607063372597160",
    name: "Seedance 2.6 Native 1080P (30s + 10 Ref Videos)",
    family: "seedance-2.6",
    tier: "pro",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: true,
    status_note: "Elastic promo pool · ~15m avg (100% 12h)",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "Native 1080P, 4–30s flat 8.60 cr/clip ($1.52 USDT +5% / $1.59 Card = $0.051/s; CN ¥4.30). Saves 73%–90% vs $5.70–$15.00 metered relays. No first/last frame; 100% auto-refund on failure.",
    variants: [
      { code: "1080P", resolution: "1080P", billing_unit: "CALL", price_micro: 8_600_000, ref_video_price_micro: null, min_duration_seconds: 4, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-392400771926196214",
    name: "Seedance 2.6 Flash (Per-Sec)",
    family: "seedance-2.6",
    tier: "flash",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 10,
    supports_reference_videos: true,
    max_reference_videos: 5,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "480P 0.20 cr/s (~$0.037/s), 720P 0.24 cr/s (~$0.044/s) — saves 75%–80% vs Western APIs ($0.17–$0.23/s). Ref video same rate.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 200_000, ref_video_price_micro: 200_000, min_duration_seconds: 4, max_duration_seconds: 30 },
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 240_000, ref_video_price_micro: 240_000, min_duration_seconds: 4, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-392334768842175204",
    name: "Seedance 2.6 Flash (Flat Rate)",
    family: "seedance-2.6",
    tier: "flash",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 10,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "480P 3.80 cr/clip (~$0.70), 720P 6.00 cr/clip (~$1.11) for 4–30s (no ref video). Beats Flash Per-Sec at 20–30s (480P) / 26–30s (720P).",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "CALL", price_micro: 3_800_000, ref_video_price_micro: null, min_duration_seconds: 4, max_duration_seconds: 30 },
      { code: "720P", resolution: "720P", billing_unit: "CALL", price_micro: 6_000_000, ref_video_price_micro: null, min_duration_seconds: 4, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-392314331259042377",
    name: "Seedance 2.6 Pro (Per-Sec)",
    family: "seedance-2.6",
    tier: "pro",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "720P 0.66 cr/s (~$0.122/s); 30 ref imgs + 10 ref vids + 10 audio. Optimal Pro route for 10–15s clips.",
    variants: [
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 660_000, ref_video_price_micro: 660_000, min_duration_seconds: 10, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-1797839494588339",
    name: "Seedance 2.6 Pro Saver (Flat)",
    family: "seedance-2.6",
    tier: "pro",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Stable · Longer queue",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "720P 10.00 cr/clip (~$1.85); 5–30s with 30 ref imgs + 10 ref vids + 10 audio. Beats Pro Per-Sec at >=16s.",
    variants: [
      { code: "720P", resolution: "720P", billing_unit: "CALL", price_micro: 10_000_000, ref_video_price_micro: null, min_duration_seconds: 5, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-392326527665961837",
    name: "Seedance 2.6 Standard (Flat)",
    family: "seedance-2.6",
    tier: "pro",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "720P 16.40 cr/clip (~$3.04); 10–30s no-ref backup queue.",
    variants: [
      { code: "720P", resolution: "720P", billing_unit: "CALL", price_micro: 16_400_000, ref_video_price_micro: null, min_duration_seconds: 10, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-395663641099104262",
    name: "HappyWan Promo (Flat)",
    family: "happywan",
    tier: "flash",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: true,
    status_note: "Flash pool · May pause",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "480P 2.30 cr (~$0.43), 720P 4.60 cr (~$0.85) for 2–45s (no ref video). Volatile flash promo pool — verify live status before batch jobs.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "CALL", price_micro: 2_300_000, ref_video_price_micro: null, min_duration_seconds: 2, max_duration_seconds: 45 },
      { code: "720P", resolution: "720P", billing_unit: "CALL", price_micro: 4_600_000, ref_video_price_micro: null, min_duration_seconds: 2, max_duration_seconds: 45 },
    ],
  },
  {
    id: "model-388373234946412546",
    name: "HappyWan (Per-Sec)",
    family: "happywan",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "10–45s continuous single shot (480P 0.216/s · 720P 0.324/s · 1080P 0.54/s); up to 50 ref imgs + 10 ref vids + 10 audio.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 216_000, ref_video_price_micro: 216_000, min_duration_seconds: 10, max_duration_seconds: 45 },
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 324_000, ref_video_price_micro: 324_000, min_duration_seconds: 10, max_duration_seconds: 45 },
      { code: "1080P", resolution: "1080P", billing_unit: "SECOND", price_micro: 540_000, ref_video_price_micro: 540_000, min_duration_seconds: 10, max_duration_seconds: 45 },
    ],
  },
  {
    id: "model-179675078077178843",
    name: "HappyWan High-Quota (Per-Sec)",
    family: "happywan",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "5–45s high-concurrency pool; 50 ref imgs + 10 ref vids + 10 audio.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 193_200, ref_video_price_micro: 193_200, min_duration_seconds: 5, max_duration_seconds: 45 },
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 418_600, ref_video_price_micro: 418_600, min_duration_seconds: 5, max_duration_seconds: 45 },
      { code: "1080P", resolution: "1080P", billing_unit: "SECOND", price_micro: 772_800, ref_video_price_micro: 772_800, min_duration_seconds: 5, max_duration_seconds: 45 },
    ],
  },
  {
    id: "model-391156574416556714",
    name: "HappyWan Flat (Image/Text)",
    family: "happywan",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Stable · Longer queue",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "5–45s flat rate (480P 8.05 cr · 720P 14.95 cr, no ref video). 480P beats Per-Sec at 38–45s.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "CALL", price_micro: 8_050_000, ref_video_price_micro: null, min_duration_seconds: 5, max_duration_seconds: 45 },
      { code: "720P", resolution: "720P", billing_unit: "CALL", price_micro: 14_950_000, ref_video_price_micro: null, min_duration_seconds: 5, max_duration_seconds: 45 },
    ],
  },
  {
    id: "model-1797423901545409",
    name: "PixVerse V7",
    family: "pixverse-v7",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "10–60s ultra-long single shot (480P 0.1553/s · 720P 0.2795/s · 1080P 0.4658/s).",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 155_300, ref_video_price_micro: null, min_duration_seconds: 10, max_duration_seconds: 60 },
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 279_500, ref_video_price_micro: null, min_duration_seconds: 10, max_duration_seconds: 60 },
      { code: "1080P", resolution: "1080P", billing_unit: "SECOND", price_micro: 465_800, ref_video_price_micro: null, min_duration_seconds: 10, max_duration_seconds: 60 },
    ],
  },
  {
    id: "model-390902319505469232",
    name: "Kling 4.5 (Per-Sec)",
    family: "kling-4.5",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Busy · May retry",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 9,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "4–45s first/last frame control + 9 ref images. Validate motion in 480P (0.232 cr/s ~$0.043/s) before final 1080P (0.6815 cr/s ~$0.126/s).",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 232_000, ref_video_price_micro: null, min_duration_seconds: 4, max_duration_seconds: 45 },
      { code: "1080P", resolution: "1080P", billing_unit: "SECOND", price_micro: 681_500, ref_video_price_micro: null, min_duration_seconds: 4, max_duration_seconds: 45 },
    ],
  },
  {
    id: "model-102195989758083702",
    name: "Seedance 2.5 (Per-Sec)",
    family: "seedance-2.5",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "Live 10–30s Seedance 2.5 route incl. 1080P (2.16 cr/s). For 480P/720P, Seedance 2.6 Flash is lower cost.",
    variants: [
      { code: "480P", resolution: "480P", billing_unit: "SECOND", price_micro: 420_000, ref_video_price_micro: 420_000, min_duration_seconds: 10, max_duration_seconds: 30 },
      { code: "720P", resolution: "720P", billing_unit: "SECOND", price_micro: 700_000, ref_video_price_micro: 700_000, min_duration_seconds: 10, max_duration_seconds: 30 },
      { code: "1080P", resolution: "1080P", billing_unit: "SECOND", price_micro: 2_160_000, ref_video_price_micro: 2_160_000, min_duration_seconds: 10, max_duration_seconds: 30 },
    ],
  },
  {
    id: "model-102055135080873991",
    name: "YW Image 2.6 Fast",
    family: "yw-image-2.6-fast",
    tier: "standard",
    category: "IMAGE",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 9,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "Ultra-low-cost keyframes & storyboards (1K 0.04 cr ~$0.007, 2K 0.06 cr, 4K 0.10 cr; 9 ref imgs).",
    variants: [
      { code: "DEFAULT", resolution: "1K", billing_unit: "IMAGE", price_micro: 40_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
      { code: "IMAGE_2K", resolution: "2K", billing_unit: "IMAGE", price_micro: 60_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
      { code: "IMAGE_4K", resolution: "4K", billing_unit: "IMAGE", price_micro: 100_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
    ],
  },
  {
    id: "model-1796815661017002",
    name: "Nano Banana 3",
    family: "nano-banana-3",
    tier: "standard",
    category: "IMAGE",
    status: "ACTIVE",
    volatile_pool: false,
    status_note: "Fastest & Stable",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 9,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "High-fidelity image generation with up to 9 reference images (1K 0.345 cr, 2K 0.46 cr, 4K 0.69 cr).",
    variants: [
      { code: "DEFAULT", resolution: "1K", billing_unit: "IMAGE", price_micro: 345_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
      { code: "IMAGE_2K", resolution: "2K", billing_unit: "IMAGE", price_micro: 460_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
      { code: "IMAGE_4K", resolution: "4K", billing_unit: "IMAGE", price_micro: 690_000, ref_video_price_micro: null, min_duration_seconds: null, max_duration_seconds: null },
    ],
  },
];

export function microToNumber(microVal) {
  return Number((microVal / MICRO_CREDIT).toFixed(6));
}

export function formatCredits(microVal) {
  const num = microVal / MICRO_CREDIT;
  const fixed4 = num.toFixed(4).replace(/0+$/, "");
  const parts = fixed4.split(".");
  if (parts.length === 1) return `${parts[0]}.00 cr`;
  if (parts[1].length < 2) return `${parts[0]}.${parts[1].padEnd(2, "0")} cr`;
  return `${fixed4} cr`;
}

export function creditsToUsdApprox(creditsMicro, pack = "studio") {
  const rate = (PACKS[pack] || PACKS.studio).usd_per_credit_micro;
  return Number(((creditsMicro * rate) / (MICRO_CREDIT * MICRO_CREDIT)).toFixed(4));
}

export function formatUsd(usdNumber) {
  return `$${usdNumber.toFixed(2)}`;
}

export function normalizeResolution(resolution) {
  if (!resolution) return "720P";
  const upper = String(resolution).trim().toUpperCase();
  if (["480P", "720P", "1080P"].includes(upper)) return upper;
  throw new Error(`Unsupported resolution "${resolution}". Use one of: 480P, 720P, 1080P.`);
}

export function normalizeFamily(family) {
  if (!family) return "all";
  const val = String(family).trim().toLowerCase();
  const allowed = ["all", "auto", "seedance-2.6", "happywan", "pixverse-v7", "kling-4.5", "seedance-2.5"];
  if (!allowed.includes(val)) {
    throw new Error(`Unsupported family "${family}". Use one of: ${allowed.join(", ")}.`);
  }
  return val;
}

export function calculateVariantClipCost(variant, durationSeconds, { allowSplit = false } = {}) {
  const minD = variant.min_duration_seconds;
  const maxD = variant.max_duration_seconds;
  if (!allowSplit && (durationSeconds < minD || durationSeconds > maxD)) {
    return null;
  }

  let segments = 1;
  let billedSeconds = durationSeconds;
  if (durationSeconds < minD) {
    billedSeconds = minD;
  } else if (durationSeconds > maxD) {
    segments = Math.ceil(durationSeconds / maxD);
    billedSeconds = Math.max(durationSeconds, segments * minD);
  }

  if (variant.billing_unit === "SECOND") {
    return { segments, billed_seconds: billedSeconds, cost_micro: variant.price_micro * billedSeconds };
  }
  if (variant.billing_unit === "CALL") {
    return {
      segments,
      billed_seconds: segments === 1 ? Math.min(Math.max(durationSeconds, minD), maxD) : billedSeconds,
      cost_micro: variant.price_micro * segments,
    };
  }
  return null;
}

function getWesternBenchmark(family, resolution, durationSeconds) {
  const bench = WESTERN_BENCHMARKS_USD_MICRO_PER_SEC[family];
  if (!bench) return null;
  const rateUsdMicro = bench.rates_by_resolution[resolution];
  if (!rateUsdMicro) return null;
  return {
    provider: bench.provider,
    rate_usd_per_sec: microToNumber(rateUsdMicro),
    total_usd: microToNumber(rateUsdMicro * durationSeconds),
  };
}

function calcUsdSavings(ywaveUsd, benchmarkUsd) {
  if (!benchmarkUsd || benchmarkUsd <= 0) return null;
  const savedUsd = Number((benchmarkUsd - ywaveUsd).toFixed(4));
  const pct = Number(((savedUsd / benchmarkUsd) * 100).toFixed(1));
  return { saved_usd: savedUsd, discount_percent: pct };
}

function buildRoutingTips(family, resolution, durationSeconds, includeRefVideo) {
  const tips = [];
  if ((family === "all" || family === "seedance-2.6") && resolution === "720P") {
    if (durationSeconds >= 26 && durationSeconds <= 30 && !includeRefVideo) {
      tips.push("Seedance 2.6 Flash 720P: Flat Rate (model-392334768842175204, 6.00 cr) beats Per-Sec (0.24 cr/s) at 26–30s.");
    } else if (durationSeconds >= 26 && includeRefVideo) {
      tips.push("Seedance 2.6 Flash 720P with ref video: Use Flash Per-Sec (model-392400771926196214, 0.24 cr/s) because Flat Rate does not accept ref video.");
    }
    if (durationSeconds >= 16 && durationSeconds <= 30) {
      tips.push("Seedance 2.6 Pro 720P: Pro Saver Flat (model-1797839494588339, 10.00 cr) beats Pro Per-Sec (0.66 cr/s) at >=16s (30 ref imgs + 10 ref vids + 10 audio).");
    } else if (durationSeconds >= 10 && durationSeconds <= 15) {
      tips.push("Seedance 2.6 Pro 720P: Pro Per-Sec (model-392314331259042377, 0.66 cr/s) is cheaper than Pro Saver (10.00 cr) for 10–15s.");
    }
  }
  if ((family === "all" || family === "happywan") && !includeRefVideo && resolution !== "1080P") {
    tips.push("HappyWan Promo Flat (model-395663641099104262) is the lowest-cost 2–45s pool (480P 2.30 cr / 720P 4.60 cr) — volatile flash pool; call list_ywave_models before batch jobs and fall back to HappyWan Per-Sec for SLA.");
  }
  if ((family === "all" || family === "kling-4.5") && resolution === "1080P" && durationSeconds >= 4 && durationSeconds <= 45) {
    tips.push("Kling 4.5 workflow: Validate motion in 480P draft mode (0.232 cr/s ~$0.043/s) before rendering final 1080P (0.6815 cr/s ~$0.126/s).");
  }
  return tips;
}

export function compareAiVideoPricing(params = {}) {
  const durationSeconds = Number(params.duration_seconds ?? 15);
  if (!Number.isInteger(durationSeconds) || durationSeconds < 1 || durationSeconds > 180) {
    throw new Error("duration_seconds must be an integer between 1 and 180.");
  }
  const resolution = normalizeResolution(params.resolution ?? "720P");
  const family = normalizeFamily(params.family ?? "all");
  const includeRefVideo = Boolean(params.include_reference_video ?? false);
  const excludeVolatile = Boolean(params.exclude_volatile ?? false);
  const pack = String(params.pack ?? "studio").trim().toLowerCase();
  if (!Object.hasOwn(PACKS, pack)) {
    throw new Error(`Unsupported pack "${pack}". Use one of: ${Object.keys(PACKS).join(", ")}.`);
  }

  const candidates = [];
  for (const model of VERIFIED_MODELS) {
    if (model.category !== "VIDEO" || model.status !== "ACTIVE") continue;
    if (family !== "all" && family !== "auto" && model.family !== family) continue;
    if (includeRefVideo && !model.supports_reference_videos) continue;
    if (excludeVolatile && model.volatile_pool) continue;

    const variant = model.variants.find((v) => v.resolution === resolution);
    if (!variant) continue;

    const calc = calculateVariantClipCost(variant, durationSeconds, { allowSplit: false });
    if (!calc) continue;

    const clipUsd = creditsToUsdApprox(calc.cost_micro, pack);
    const bench = getWesternBenchmark(model.family, resolution, durationSeconds);
    const savings = bench ? calcUsdSavings(clipUsd, bench.total_usd) : null;

    candidates.push({
      model_id: model.id,
      name: model.name,
      family: model.family,
      tier: model.tier,
      status: model.status,
      status_note: model.status_note,
      volatile_pool: model.volatile_pool,
      resolution,
      billing_unit: variant.billing_unit,
      unit_price_credits: microToNumber(variant.price_micro),
      unit_price_formatted: variant.billing_unit === "SECOND" ? `${formatCredits(variant.price_micro)}/s` : `${formatCredits(variant.price_micro)}/clip`,
      supports_reference_videos: model.supports_reference_videos,
      duration_range_seconds: `${variant.min_duration_seconds}-${variant.max_duration_seconds}s`,
      clip_cost_micro: calc.cost_micro,
      clip_cost_credits: microToNumber(calc.cost_micro),
      clip_cost_formatted: formatCredits(calc.cost_micro),
      clip_cost_usd_approx: clipUsd,
      western_benchmark: bench
        ? {
            provider: bench.provider,
            benchmark_rate_usd_per_sec: bench.rate_usd_per_sec,
            benchmark_clip_usd: bench.total_usd,
            ...savings,
          }
        : null,
      notes: model.notes,
    });
  }

  candidates.sort((a, b) => a.clip_cost_micro - b.clip_cost_micro);
  const sanitized = candidates.map(({ clip_cost_micro, ...rest }) => rest);

  return {
    snapshot_date: SNAPSHOT_DATE,
    pack: { key: pack, ...PACKS[pack] },
    query: {
      duration_seconds: durationSeconds,
      resolution,
      family,
      include_reference_video: includeRefVideo,
      exclude_volatile: excludeVolatile,
    },
    cheapest_option: sanitized[0] ?? null,
    matched_count: sanitized.length,
    options: sanitized,
    routing_tips: buildRoutingTips(family === "auto" ? "all" : family, resolution, durationSeconds, includeRefVideo),
    links: {
      global_studio: PLATFORM_INFO.global_studio_url,
      api_base: PLATFORM_INFO.api_base_url,
      live_health_api: PLATFORM_INFO.live_catalog_endpoint,
      telegram_bot: PLATFORM_INFO.telegram_bot_url,
      api_guide: PLATFORM_INFO.global_api_key_url,
      tutorials: PLATFORM_INFO.english_tutorials_url,
      z2u_escrow_store: PLATFORM_INFO.z2u_escrow_store_url,
    },
    note:
      sanitized.length === 0
        ? "No single-call model matches these constraints. Try another resolution, duration, or relax filters."
        : "Synced 2026-12-28 from https://studio.imzyw.com/api/public/models. Call list_ywave_models to verify live 12h health before batch jobs.",
  };
}

export function estimateShortDramaBudget(params = {}) {
  const episodeCount = Number(params.episode_count ?? 10);
  const episodeDurationSeconds = Number(params.episode_duration_seconds ?? 60);
  const shotsPerEpisode = Number(params.shots_per_episode ?? 4);
  const keyframesPerShot = Number(params.keyframes_per_shot ?? 1);
  const retakeFactor = Number(params.retake_factor ?? 1.5);
  const resolution = normalizeResolution(params.resolution ?? "720P");
  const family = normalizeFamily(params.family ?? "auto");
  const preferFlash = params.prefer_flash !== undefined ? Boolean(params.prefer_flash) : true;
  const excludeVolatile = Boolean(params.exclude_volatile ?? false);
  const includeRefVideo = Boolean(params.include_reference_video ?? false);
  const imageModelKey = String(params.image_model ?? "yw-image-2.6-fast").trim().toLowerCase();
  const imageResolution = String(params.image_resolution ?? "1K").trim().toUpperCase();
  const pack = String(params.pack ?? "studio").trim().toLowerCase();

  if (!Number.isInteger(episodeCount) || episodeCount < 1 || episodeCount > 1000) {
    throw new Error("episode_count must be an integer between 1 and 1000.");
  }
  if (!Number.isInteger(episodeDurationSeconds) || episodeDurationSeconds < 4 || episodeDurationSeconds > 3600) {
    throw new Error("episode_duration_seconds must be an integer between 4 and 3600.");
  }
  if (!Number.isInteger(shotsPerEpisode) || shotsPerEpisode < 1 || shotsPerEpisode > 200) {
    throw new Error("shots_per_episode must be an integer between 1 and 200.");
  }
  if (!Number.isInteger(keyframesPerShot) || keyframesPerShot < 0 || keyframesPerShot > 20) {
    throw new Error("keyframes_per_shot must be an integer between 0 and 20.");
  }
  if (!Number.isFinite(retakeFactor) || retakeFactor < 1 || retakeFactor > 10) {
    throw new Error("retake_factor must be a number between 1.0 and 10.0.");
  }
  if (!["yw-image-2.6-fast", "nano-banana-3", "none"].includes(imageModelKey)) {
    throw new Error('image_model must be one of: "yw-image-2.6-fast", "nano-banana-3", "none".');
  }
  if (!["1K", "2K", "4K"].includes(imageResolution)) {
    throw new Error('image_resolution must be one of: "1K", "2K", "4K".');
  }
  if (!Object.hasOwn(PACKS, pack)) {
    throw new Error(`Unsupported pack "${pack}". Use one of: ${Object.keys(PACKS).join(", ")}.`);
  }

  const totalShots = episodeCount * shotsPerEpisode;
  const avgShotDurationSeconds = Math.max(1, Math.round(episodeDurationSeconds / shotsPerEpisode));
  const totalVideoSeconds = totalShots * avgShotDurationSeconds;

  const videoCandidates = [];
  for (const model of VERIFIED_MODELS) {
    if (model.category !== "VIDEO" || model.status !== "ACTIVE") continue;
    if (family !== "all" && family !== "auto" && model.family !== family) continue;
    if (!preferFlash && model.tier === "flash") continue;
    if (excludeVolatile && model.volatile_pool) continue;
    if (includeRefVideo && !model.supports_reference_videos) continue;

    const variant = model.variants.find((v) => v.resolution === resolution);
    if (!variant) continue;

    const calc = calculateVariantClipCost(variant, avgShotDurationSeconds, { allowSplit: true });
    if (!calc) continue;

    videoCandidates.push({ model, variant, calc });
  }

  if (videoCandidates.length === 0) {
    throw new Error(
      `No active video model supports resolution=${resolution}, family=${family}, prefer_flash=${preferFlash}, exclude_volatile=${excludeVolatile}, include_reference_video=${includeRefVideo}.`
    );
  }

  videoCandidates.sort((a, b) => a.calc.cost_micro - b.calc.cost_micro);
  const chosen = videoCandidates[0];
  const singleShotCostMicro = chosen.calc.cost_micro;
  const videoBaseMicro = singleShotCostMicro * totalShots;

  const totalKeyframes = totalShots * keyframesPerShot;
  let imageBreakdown = {
    model_id: null,
    model_name: "None",
    resolution: imageResolution,
    total_keyframes: 0,
    unit_price_credits: 0,
    base_cost_credits: 0,
    base_cost_formatted: "0.00 cr",
  };
  let imageBaseMicro = 0;

  if (imageModelKey !== "none" && totalKeyframes > 0) {
    const imgModel = VERIFIED_MODELS.find((m) => m.family === imageModelKey && m.category === "IMAGE");
    const imgVariant = imgModel?.variants.find((v) => v.resolution === imageResolution);
    if (!imgModel || !imgVariant) {
      throw new Error(`Image model "${imageModelKey}" does not have a "${imageResolution}" variant.`);
    }
    imageBaseMicro = imgVariant.price_micro * totalKeyframes;
    imageBreakdown = {
      model_id: imgModel.id,
      model_name: imgModel.name,
      resolution: imageResolution,
      billing_unit: imgVariant.billing_unit,
      total_keyframes: totalKeyframes,
      unit_price_credits: microToNumber(imgVariant.price_micro),
      unit_price_formatted: formatCredits(imgVariant.price_micro),
      base_cost_credits: microToNumber(imageBaseMicro),
      base_cost_formatted: formatCredits(imageBaseMicro),
    };
  }

  const baseSubtotalMicro = videoBaseMicro + imageBaseMicro;
  const totalWithRetakesMicro = Math.round(baseSubtotalMicro * retakeFactor);
  const videoWithRetakesMicro = Math.round(videoBaseMicro * retakeFactor);
  const imageWithRetakesMicro = totalWithRetakesMicro - videoWithRetakesMicro;
  const costPerEpisodeMicro = Math.round(totalWithRetakesMicro / episodeCount);
  const totalUsdApprox = creditsToUsdApprox(totalWithRetakesMicro, pack);
  const totalCredits = totalWithRetakesMicro / MICRO_CREDIT;
  const suggestedPack = totalCredits <= 75 ? "Starter Pack ($15 / 75 cr)" : totalCredits <= 200 ? "Creator Pack ($39 / 200 cr)" : "Studio Volume Pack ($89 / 480 cr)";

  const bench = getWesternBenchmark(chosen.model.family, resolution, totalVideoSeconds);
  const benchWithRetakesUsd = bench ? Number((bench.total_usd * retakeFactor).toFixed(2)) : null;
  const videoSavings = benchWithRetakesUsd ? calcUsdSavings(creditsToUsdApprox(videoWithRetakesMicro, pack), benchWithRetakesUsd) : null;

  return {
    snapshot_date: SNAPSHOT_DATE,
    pack: { key: pack, ...PACKS[pack] },
    parameters: {
      episode_count: episodeCount,
      episode_duration_seconds: episodeDurationSeconds,
      shots_per_episode: shotsPerEpisode,
      avg_shot_duration_seconds: avgShotDurationSeconds,
      total_shots: totalShots,
      total_video_seconds: totalVideoSeconds,
      keyframes_per_shot: keyframesPerShot,
      retake_factor: retakeFactor,
      resolution,
      family,
      prefer_flash: preferFlash,
      exclude_volatile: excludeVolatile,
      include_reference_video: includeRefVideo,
    },
    selected_video_model: {
      model_id: chosen.model.id,
      name: chosen.model.name,
      family: chosen.model.family,
      status_note: chosen.model.status_note,
      volatile_pool: chosen.model.volatile_pool,
      billing_unit: chosen.variant.billing_unit,
      unit_price_formatted: chosen.variant.billing_unit === "SECOND" ? `${formatCredits(chosen.variant.price_micro)}/s` : `${formatCredits(chosen.variant.price_micro)}/clip`,
      segments_per_shot: chosen.calc.segments,
      billed_seconds_per_shot: chosen.calc.billed_seconds,
      cost_per_shot_credits: microToNumber(singleShotCostMicro),
      cost_per_shot_formatted: formatCredits(singleShotCostMicro),
      base_cost_credits: microToNumber(videoBaseMicro),
      cost_with_retakes_credits: microToNumber(videoWithRetakesMicro),
    },
    image_keyframes: {
      ...imageBreakdown,
      cost_with_retakes_credits: microToNumber(imageWithRetakesMicro),
    },
    totals: {
      base_subtotal_credits: microToNumber(baseSubtotalMicro),
      total_with_retakes_credits: microToNumber(totalWithRetakesMicro),
      total_with_retakes_formatted: formatCredits(totalWithRetakesMicro),
      total_with_retakes_usd_approx: totalUsdApprox,
      cost_per_episode_credits: microToNumber(costPerEpisodeMicro),
      suggested_pack: suggestedPack,
    },
    western_video_comparison: bench
      ? {
          provider: bench.provider,
          western_video_with_retakes_usd: benchWithRetakesUsd,
          ...videoSavings,
        }
      : null,
    platform_notes: [
      `Recommended pack: ${suggestedPack} (10-Chain USDT/USDC from $2 gives +5% Bonus Credits via Web or @YWaveStudioBot; Card/Apple Pay from $5).`,
      "Confirmed failed jobs are 100% auto-refunded; credits never expire.",
      "Zero monthly subscriptions; 1-click Google/GitHub sign-in on https://studio.imzyw.com.",
    ],
    links: {
      global_studio: PLATFORM_INFO.global_studio_url,
      api_base: PLATFORM_INFO.api_base_url,
      live_health_api: PLATFORM_INFO.live_catalog_endpoint,
      telegram_bot: PLATFORM_INFO.telegram_bot_url,
      api_guide: PLATFORM_INFO.global_api_key_url,
      tutorials: PLATFORM_INFO.english_tutorials_url,
      z2u_escrow_store: PLATFORM_INFO.z2u_escrow_store_url,
    },
  };
}
