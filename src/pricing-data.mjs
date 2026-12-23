/**
 * Verified YWave (https://yw.ljvideo.cn) public retail pricing catalog (2026-12-23).
 * All prices are stored in integer micro-yuan (1 CNY = 1,000,000 micro-yuan, 1 Credit = 1 CNY)
 * to eliminate IEEE-754 floating-point drift during comparisons and batch budget rollups.
 */

export const SNAPSHOT_DATE = "2026-12-23";
export const APPROX_CNY_PER_USD = 7.2;
export const MICRO_YUAN_PER_CNY = 1_000_000;
export const UTM_QUERY = "utm_source=mcp_github&utm_campaign=ywave_mcp_dec23";

export const PLATFORM_INFO = {
  name: "YWave",
  site_url: `https://yw.ljvideo.cn/?${UTM_QUERY}`,
  api_docs_url: `https://yw.ljvideo.cn/api-docs?${UTM_QUERY}`,
  models_url: `https://yw.ljvideo.cn/models?${UTM_QUERY}`,
  live_catalog_endpoint: "https://yw.ljvideo.cn/api/model-catalog",
  endpoints: {
    china: {
      native: "https://yw.ljvideo.cn/api/open/v1",
      new_api: "https://yw.ljvideo.cn/api/compat/v1",
      volcengine_ark: "https://yw.ljvideo.cn/api/compat/v3",
    },
    global: {
      native: "https://api.lingjingcz.com/api/open/v1",
      new_api: "https://api.lingjingcz.com/api/compat/v1",
      volcengine_ark: "https://api.lingjingcz.com/api/compat/v3",
    },
  },
  terms: {
    business_license_required: false,
    invite_code_required: false,
    min_topup_cny: 10,
    payment_methods: ["WeChat Pay", "Alipay"],
    credit_ratio: "1 Credit = ¥1 CNY",
    credits_expire: false,
    failed_job_auto_refund: true,
    referral_program: "5% lifetime referral credit program active",
    output_retention_hours: 24,
  },
};

/**
 * Official cloud reference rates in integer micro-yuan per second.
 * Used strictly as transparent benchmark baselines in pricing comparisons.
 */
export const OFFICIAL_BENCHMARKS_MICRO_YUAN_PER_SEC = {
  "seedance-2.6": {
    provider: "Volcengine Official (Seedance 2.6 reference)",
    rates_by_resolution: {
      "720P": 1_510_000, // ~¥1.51/s
    },
  },
  "seedance-2.5": {
    provider: "Volcengine Official (Seedance 2.5 reference)",
    rates_by_resolution: {
      "720P": 1_814_000, // ~¥1.814/billed s
    },
  },
  happywan: {
    provider: "Alibaba Cloud Bailian Official (HappyWan / Wan reference)",
    rates_by_resolution: {
      "480P": 300_000, // ¥0.30/s
      "720P": 600_000, // ¥0.60/s
      "1080P": 1_200_000, // ¥1.20/s
    },
  },
  "pixverse-v7": {
    provider: "PixVerse Official (1080P reference)",
    rates_by_resolution: {
      "1080P": 900_000, // ~¥0.90/s
    },
  },
};

/**
 * Verified 2026-12-23 public retail model snapshot.
 * `status` reflects live `https://yw.ljvideo.cn/api/model-catalog` check on 2026-12-23.
 */
export const VERIFIED_MODELS = [
  {
    id: "model-392400771926196214",
    name: "Seedance 2.6 Flash Per-Second",
    display_name_zh: "特惠版 Seedance 2.6 Flash 满血按秒",
    family: "seedance-2.6",
    tier: "flash",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 10,
    supports_reference_videos: true,
    max_reference_videos: 5,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "Ref video billed at the same rate (¥0.115/s). Best Flash route for 4–24s clips.",
    variants: [
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 115_000,
        reference_video_price_micro_yuan: 115_000,
        min_duration_seconds: 4,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-392334768842175204",
    name: "Seedance 2.6 Flash Per-Run",
    display_name_zh: "特惠版 Seedance 2.6 Flash 满血按次",
    family: "seedance-2.6",
    tier: "flash",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 10,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "Flat ¥2.875/run (4–30s, no ref video). Beats Flash per-second at 25–30s (tie at 25s).",
    variants: [
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "CALL",
        price_micro_yuan: 2_875_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 4,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-392314331259042377",
    name: "Seedance 2.6 Flagship Per-Second",
    display_name_zh: "Seedance 2.6 满血按秒",
    family: "seedance-2.6",
    tier: "flagship",
    category: "VIDEO",
    status: "MAINTENANCE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "Best Flagship per-second route for 10–15s clips (no ref video). Marked MAINTENANCE on live catalog check 2026-12-23; verify with list_ywave_models or route 5–30s jobs to Super Deal (model-1797839494588339).",
    variants: [
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 333_500,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-1797839494588339",
    name: "Seedance 2.6 Super Deal Per-Run",
    display_name_zh: "特惠版 seedance2.6超级特惠",
    family: "seedance-2.6",
    tier: "flagship",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "Flat ¥5.175/run (5–30s, 30 ref images + 10 ref videos + 10 ref audios). Beats Flagship per-second (¥0.3335/s) at >=16s (16–30s).",
    variants: [
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "CALL",
        price_micro_yuan: 5_175_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 5,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-392326527665961837",
    name: "Seedance 2.6 Flagship Per-Run (No Ref Video)",
    display_name_zh: "seedance2.6  满血按次（无参考视频）",
    family: "seedance-2.6",
    tier: "flagship",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "Flat ¥8.625/run (4–30s, no ref video). Beats Flagship per-second at 26–30s.",
    variants: [
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "CALL",
        price_micro_yuan: 8_625_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 4,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-388373234946412546",
    name: "HappyWan Special Per-Second",
    display_name_zh: "特惠版HappyWan",
    family: "happywan",
    tier: "special",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "10–45s single shot; ref video billed at same per-second rate. Up to 76% off Alibaba Cloud Bailian official rates.",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "SECOND",
        price_micro_yuan: 92_000,
        reference_video_price_micro_yuan: 92_000,
        min_duration_seconds: 10,
        max_duration_seconds: 45,
      },
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 161_000,
        reference_video_price_micro_yuan: 161_000,
        min_duration_seconds: 10,
        max_duration_seconds: 45,
      },
      {
        code: "1080P",
        resolution: "1080P",
        billing_unit: "SECOND",
        price_micro_yuan: 287_500,
        reference_video_price_micro_yuan: 287_500,
        min_duration_seconds: 10,
        max_duration_seconds: 45,
      },
    ],
  },
  {
    id: "model-179675078077178843",
    name: "HappyWan High-Quota Per-Second",
    display_name_zh: "特惠版HappyWan （额度多）",
    family: "happywan",
    tier: "high-quota",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "5–45s single shot with higher concurrency quota; ref video billed at same per-second rate.",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "SECOND",
        price_micro_yuan: 138_000,
        reference_video_price_micro_yuan: 138_000,
        min_duration_seconds: 5,
        max_duration_seconds: 45,
      },
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 299_000,
        reference_video_price_micro_yuan: 299_000,
        min_duration_seconds: 5,
        max_duration_seconds: 45,
      },
      {
        code: "1080P",
        resolution: "1080P",
        billing_unit: "SECOND",
        price_micro_yuan: 552_000,
        reference_video_price_micro_yuan: 552_000,
        min_duration_seconds: 5,
        max_duration_seconds: 45,
      },
    ],
  },
  {
    id: "model-391156574416556714",
    name: "HappyWan Per-Run (No Ref Video)",
    display_name_zh: "happywan按次（无参考视频）",
    family: "happywan",
    tier: "special",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 50,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "5–45s flat rate (no ref video). Beats HappyWan Special per-second at >=38s (480P) and >=33s (720P).",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "CALL",
        price_micro_yuan: 3_450_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 5,
        max_duration_seconds: 45,
      },
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "CALL",
        price_micro_yuan: 5_175_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 5,
        max_duration_seconds: 45,
      },
    ],
  },
  {
    id: "model-1797423901545409",
    name: "PixVerse V7 Special",
    display_name_zh: "特惠版PixVerse V7",
    family: "pixverse-v7",
    tier: "special",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: true,
    max_reference_audios: 5,
    notes: "Ultra-long 10–60s single-shot generation. 1080P ¥0.345/s (60s ¥20.70) is ~62% below ~¥0.90/s official 1080P.",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "SECOND",
        price_micro_yuan: 115_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 60,
      },
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 207_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 60,
      },
      {
        code: "1080P",
        resolution: "1080P",
        billing_unit: "SECOND",
        price_micro_yuan: 345_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 60,
      },
    ],
  },
  {
    id: "model-390902319505469232",
    name: "Kling 4.5",
    display_name_zh: "kling-4.5",
    family: "kling-4.5",
    tier: "standard",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: false,
    max_reference_images: 0,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "10–45s video generation with first/last frame control. Recommended workflow: validate motion in 480P draft mode (¥0.184/s), then render final cut in 1080P (¥0.6325/s).",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "SECOND",
        price_micro_yuan: 184_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 45,
      },
      {
        code: "1080P",
        resolution: "1080P",
        billing_unit: "SECOND",
        price_micro_yuan: 632_500,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 10,
        max_duration_seconds: 45,
      },
    ],
  },
  {
    id: "model-380066518676792496",
    name: "Seedance 2.5 Per-Second",
    display_name_zh: "特惠版 Seedance 2.5满血满参按秒",
    family: "seedance-2.5",
    tier: "standard",
    category: "VIDEO",
    status: "MAINTENANCE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 30,
    supports_reference_videos: true,
    max_reference_videos: 10,
    supports_reference_audios: true,
    max_reference_audios: 10,
    notes: "4–30s legacy Seedance 2.5 route. Marked MAINTENANCE on live catalog check 2026-12-23; verify with list_ywave_models before batch jobs.",
    variants: [
      {
        code: "480P",
        resolution: "480P",
        billing_unit: "SECOND",
        price_micro_yuan: 237_900,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 4,
        max_duration_seconds: 30,
      },
      {
        code: "720P",
        resolution: "720P",
        billing_unit: "SECOND",
        price_micro_yuan: 328_900,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 4,
        max_duration_seconds: 30,
      },
    ],
  },
  {
    id: "model-1793543789907796",
    name: "MiniMax-H3 Special",
    display_name_zh: "Minimax-H3 特惠版",
    family: "minimax-h3",
    tier: "special",
    category: "VIDEO",
    status: "ACTIVE",
    supports_first_last_frame: true,
    supports_reference_images: true,
    max_reference_images: 8,
    supports_reference_videos: true,
    max_reference_videos: 3,
    supports_reference_audios: true,
    max_reference_audios: 3,
    notes: "Ultra-budget fixed 15s 768P video generation at ¥0.65/run.",
    variants: [
      {
        code: "768P",
        resolution: "768P",
        billing_unit: "CALL",
        price_micro_yuan: 650_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: 15,
        max_duration_seconds: 15,
      },
    ],
  },
  {
    id: "model-389365808612900864",
    name: "Magic MJ (4-Image Grid)",
    display_name_zh: "神奇的mj",
    family: "magic-mj",
    tier: "standard",
    category: "IMAGE",
    status: "MAINTENANCE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 20,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "Generates a 4-image grid per call (1K ¥0.575/run, 2K ¥0.92/run). Marked MAINTENANCE on live catalog check 2026-12-23; verify live status via list_ywave_models.",
    variants: [
      {
        code: "1K",
        resolution: "1K",
        billing_unit: "CALL",
        price_micro_yuan: 575_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
      {
        code: "2K",
        resolution: "2K",
        billing_unit: "CALL",
        price_micro_yuan: 920_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
    ],
  },
  {
    id: "model-1796815661017002",
    name: "Banana 3 (香蕉 3)",
    display_name_zh: "香蕉 3",
    family: "banana-3",
    tier: "standard",
    category: "IMAGE",
    status: "ACTIVE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 9,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "High-fidelity per-image generation with up to 9 reference images (1K ¥0.345, 2K ¥0.46, 4K ¥0.69).",
    variants: [
      {
        code: "DEFAULT",
        resolution: "1K",
        billing_unit: "IMAGE",
        price_micro_yuan: 345_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
      {
        code: "IMAGE_2K",
        resolution: "2K",
        billing_unit: "IMAGE",
        price_micro_yuan: 460_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
      {
        code: "IMAGE_4K",
        resolution: "4K",
        billing_unit: "IMAGE",
        price_micro_yuan: 690_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
    ],
  },
  {
    id: "model-1793885493943591",
    name: "LJ image2.6",
    display_name_zh: "LJ image2.6",
    family: "lj-image-2.6",
    tier: "standard",
    category: "IMAGE",
    status: "ACTIVE",
    supports_first_last_frame: false,
    supports_reference_images: true,
    max_reference_images: 9,
    supports_reference_videos: false,
    max_reference_videos: 0,
    supports_reference_audios: false,
    max_reference_audios: 0,
    notes: "Per-image generation for keyframes & storyboards (1K ¥0.05, 2K ¥0.075, 4K ¥0.125).",
    variants: [
      {
        code: "DEFAULT",
        resolution: "1K",
        billing_unit: "IMAGE",
        price_micro_yuan: 50_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
      {
        code: "IMAGE_2K",
        resolution: "2K",
        billing_unit: "IMAGE",
        price_micro_yuan: 75_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
      {
        code: "IMAGE_4K",
        resolution: "4K",
        billing_unit: "IMAGE",
        price_micro_yuan: 125_000,
        reference_video_price_micro_yuan: null,
        min_duration_seconds: null,
        max_duration_seconds: null,
      },
    ],
  },
];

export function microToCnyNumber(microYuan) {
  return Number((microYuan / MICRO_YUAN_PER_CNY).toFixed(6));
}

export function formatCny(microYuan) {
  const num = microYuan / MICRO_YUAN_PER_CNY;
  // Show at least 2 decimals and up to 4 decimals without trailing noise
  const fixed4 = num.toFixed(4);
  const trimmed = fixed4.replace(/0+$/, "");
  const parts = trimmed.split(".");
  if (parts.length === 1) return `¥${parts[0]}.00`;
  if (parts[1].length < 2) return `¥${parts[0]}.${parts[1].padEnd(2, "0")}`;
  return `¥${trimmed}`;
}

export function microToUsdApprox(microYuan) {
  return Number((microYuan / (MICRO_YUAN_PER_CNY * APPROX_CNY_PER_USD)).toFixed(4));
}

export function normalizeResolution(resolution) {
  if (!resolution) return "720P";
  const upper = String(resolution).trim().toUpperCase();
  if (["480P", "720P", "768P", "1080P"].includes(upper)) return upper;
  throw new Error(`Unsupported resolution "${resolution}". Use one of: 480P, 720P, 768P, 1080P.`);
}

export function normalizeFamily(family) {
  if (!family) return "all";
  const val = String(family).trim().toLowerCase();
  const allowed = ["all", "auto", "seedance-2.6", "seedance-2.5", "happywan", "pixverse-v7", "kling-4.5", "minimax-h3"];
  if (!allowed.includes(val)) {
    throw new Error(`Unsupported family "${family}". Use one of: ${allowed.join(", ")}.`);
  }
  return val;
}

/**
 * Computes exact clip cost in integer micro-yuan for a given video variant and clip duration.
 * If duration exceeds variant max_duration_seconds and allowSplit is true, splits into minimal segments.
 */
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
    // Ensure each segment meets minD if needed (only matters on edge cases like 31s w/ min=10)
    billedSeconds = Math.max(durationSeconds, segments * minD);
  }

  if (variant.billing_unit === "SECOND") {
    const costMicroYuan = variant.price_micro_yuan * billedSeconds;
    return {
      segments,
      billed_seconds: billedSeconds,
      cost_micro_yuan: costMicroYuan,
    };
  }

  if (variant.billing_unit === "CALL") {
    const costMicroYuan = variant.price_micro_yuan * segments;
    return {
      segments,
      billed_seconds: segments === 1 ? Math.min(Math.max(durationSeconds, minD), maxD) : billedSeconds,
      cost_micro_yuan: costMicroYuan,
    };
  }

  return null;
}

function getOfficialBaseline(family, resolution, durationSeconds) {
  const bench = OFFICIAL_BENCHMARKS_MICRO_YUAN_PER_SEC[family];
  if (!bench) return null;
  const rateMicro = bench.rates_by_resolution[resolution];
  if (!rateMicro) return null;
  return {
    provider: bench.provider,
    rate_micro_yuan_per_sec: rateMicro,
    total_micro_yuan: rateMicro * durationSeconds,
  };
}

function calcSavings(ywaveMicroYuan, officialMicroYuan) {
  if (!officialMicroYuan || officialMicroYuan <= 0) return null;
  const savedMicroYuan = officialMicroYuan - ywaveMicroYuan;
  const pct = Number(((savedMicroYuan / officialMicroYuan) * 100).toFixed(1));
  return {
    saved_micro_yuan: savedMicroYuan,
    saved_cny: microToCnyNumber(savedMicroYuan),
    saved_cny_formatted: formatCny(savedMicroYuan),
    discount_percent: pct,
  };
}

function buildRoutingTips(family, resolution, durationSeconds, includeRefVideo) {
  const tips = [];
  if ((family === "all" || family === "seedance-2.6") && resolution === "720P") {
    if (durationSeconds >= 25 && durationSeconds <= 30) {
      if (!includeRefVideo) {
        tips.push(
          "Seedance 2.6 Flash 720P: Per-Run (model-392334768842175204, ¥2.875/run) beats or ties Per-Second (¥0.115/s) at 25–30s."
        );
      } else {
        tips.push(
          "Seedance 2.6 Flash 720P with ref video: Use Flash Per-Second (model-392400771926196214, ¥0.115/s) because Flash Per-Run does not support ref video."
        );
      }
    }
    if (durationSeconds >= 16 && durationSeconds <= 30) {
      tips.push(
        "Seedance 2.6 Flagship 720P: Super Deal Per-Run (model-1797839494588339, ¥5.175/run, 30 ref images + 10 ref videos + 10 ref audios) beats Flagship Per-Second (¥0.3335/s) at >=16s."
      );
    } else if (durationSeconds >= 5 && durationSeconds <= 15 && includeRefVideo) {
      tips.push(
        "Seedance 2.6 Flagship 720P with ref video: Super Deal Per-Run (model-1797839494588339, ¥5.175/run) supports up to 30 ref images + 10 ref videos + 10 ref audios."
      );
    } else if (durationSeconds >= 4 && durationSeconds <= 15 && !includeRefVideo) {
      tips.push(
        "Seedance 2.6 Flagship 720P: For 4–15s clips without ref video, Flagship Per-Second (model-392314331259042377, ¥0.3335/s) is cheaper than Super Deal Per-Run (¥5.175) when active."
      );
    }
  }
  if (family === "all" || family === "kling-4.5") {
    if (resolution === "1080P" && durationSeconds >= 10 && durationSeconds <= 45) {
      tips.push(
        "Kling 4.5 workflow: Validate motion and first/last frames in 480P draft mode (model-390902319505469232, ¥0.184/s) before rendering the final 1080P shot (¥0.6325/s)."
      );
    }
  }
  if (family === "all" || family === "pixverse-v7") {
    if (resolution === "1080P" && durationSeconds >= 10 && durationSeconds <= 60) {
      tips.push(
        "PixVerse V7 1080P (model-1797423901545409): ¥0.345/s up to 60s (¥20.70/clip) saves ~62% vs ~¥0.90/s official 1080P."
      );
    }
  }
  if ((family === "all" || family === "happywan") && !includeRefVideo) {
    if (resolution === "480P" && durationSeconds >= 38 && durationSeconds <= 45) {
      tips.push(
        "HappyWan 480P: Per-Run (model-391156574416556714, ¥3.45/run) beats Special Per-Second (¥0.092/s) at >=38s."
      );
    }
    if (resolution === "720P" && durationSeconds >= 33 && durationSeconds <= 45) {
      tips.push(
        "HappyWan 720P: Per-Run (model-391156574416556714, ¥5.175/run) beats Special Per-Second (¥0.161/s) at >=33s."
      );
    }
  }
  if (durationSeconds === 15 && (family === "all" || family === "minimax-h3") && resolution === "768P") {
    tips.push("MiniMax-H3 Special (model-1793543789907796) delivers 15s 768P for ¥0.65/run flat.");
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
  const includeMaintenance = Boolean(params.include_maintenance ?? false);

  const candidates = [];
  for (const model of VERIFIED_MODELS) {
    if (model.category !== "VIDEO") continue;
    if (family !== "all" && family !== "auto" && model.family !== family) continue;
    if (!includeMaintenance && model.status !== "ACTIVE") continue;
    if (includeRefVideo && !model.supports_reference_videos) continue;

    const variant = model.variants.find((v) => v.resolution === resolution);
    if (!variant) continue;

    const calc = calculateVariantClipCost(variant, durationSeconds, { allowSplit: false });
    if (!calc) continue;

    const official = getOfficialBaseline(model.family, resolution, durationSeconds);
    const savings = official ? calcSavings(calc.cost_micro_yuan, official.total_micro_yuan) : null;

    candidates.push({
      model_id: model.id,
      name: model.name,
      family: model.family,
      tier: model.tier,
      status: model.status,
      resolution,
      billing_unit: variant.billing_unit,
      unit_price_cny: microToCnyNumber(variant.price_micro_yuan),
      unit_price_formatted:
        variant.billing_unit === "SECOND"
          ? `${formatCny(variant.price_micro_yuan)}/s`
          : `${formatCny(variant.price_micro_yuan)}/run`,
      supports_reference_videos: model.supports_reference_videos,
      duration_range_seconds: `${variant.min_duration_seconds}-${variant.max_duration_seconds}s`,
      clip_cost_micro_yuan: calc.cost_micro_yuan,
      clip_cost_cny: microToCnyNumber(calc.cost_micro_yuan),
      clip_cost_formatted: formatCny(calc.cost_micro_yuan),
      clip_cost_usd_approx: microToUsdApprox(calc.cost_micro_yuan),
      official_benchmark: official
        ? {
            provider: official.provider,
            official_rate_formatted: `${formatCny(official.rate_micro_yuan_per_sec)}/s`,
            official_clip_cost_cny: microToCnyNumber(official.total_micro_yuan),
            official_clip_cost_formatted: formatCny(official.total_micro_yuan),
            ...savings,
          }
        : null,
      notes: model.notes,
    });
  }

  candidates.sort((a, b) => a.clip_cost_micro_yuan - b.clip_cost_micro_yuan);

  const sanitized = candidates.map(({ clip_cost_micro_yuan, ...rest }) => rest);
  const cheapest = sanitized[0] ?? null;

  return {
    snapshot_date: SNAPSHOT_DATE,
    currency: "CNY (1 YWave Credit = ¥1 CNY)",
    approx_fx_note: `USD figures are approximate at ${APPROX_CNY_PER_USD} CNY/USD.`,
    query: {
      duration_seconds: durationSeconds,
      resolution,
      family,
      include_reference_video: includeRefVideo,
      include_maintenance: includeMaintenance,
    },
    cheapest_option: cheapest,
    matched_count: sanitized.length,
    options: sanitized,
    routing_tips: buildRoutingTips(family === "auto" ? "all" : family, resolution, durationSeconds, includeRefVideo),
    links: {
      models: PLATFORM_INFO.models_url,
      api_docs: PLATFORM_INFO.api_docs_url,
    },
    note:
      sanitized.length === 0
        ? "No single-call model matches these exact constraints. Try another resolution, duration, or disable include_reference_video."
        : "Prices verified 2026-12-23 from https://yw.ljvideo.cn/api/model-catalog. Call list_ywave_models to verify live status before batch jobs.",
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
  const includeRefVideo = Boolean(params.include_reference_video ?? false);
  const imageModelKey = String(params.image_model ?? "lj-image-2.6").trim().toLowerCase();
  const imageResolution = String(params.image_resolution ?? "1K").trim().toUpperCase();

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
  if (!["lj-image-2.6", "magic-mj", "banana-3", "none"].includes(imageModelKey)) {
    throw new Error('image_model must be one of: "lj-image-2.6", "magic-mj", "banana-3", "none".');
  }
  if (!["1K", "2K", "4K"].includes(imageResolution)) {
    throw new Error('image_resolution must be one of: "1K", "2K", "4K".');
  }

  const totalShots = episodeCount * shotsPerEpisode;
  const avgShotDurationSeconds = Math.max(1, Math.round(episodeDurationSeconds / shotsPerEpisode));
  const totalVideoSeconds = totalShots * avgShotDurationSeconds;

  // Choose cheapest eligible active video model for avgShotDurationSeconds (allowSplit = true for long shots)
  const videoCandidates = [];
  for (const model of VERIFIED_MODELS) {
    if (model.category !== "VIDEO" || model.status !== "ACTIVE") continue;
    if (family !== "all" && family !== "auto" && model.family !== family) continue;
    if (!preferFlash && model.tier === "flash") continue;
    if (includeRefVideo && !model.supports_reference_videos) continue;

    const variant = model.variants.find((v) => v.resolution === resolution);
    if (!variant) continue;

    const calc = calculateVariantClipCost(variant, avgShotDurationSeconds, { allowSplit: true });
    if (!calc) continue;

    videoCandidates.push({ model, variant, calc });
  }

  if (videoCandidates.length === 0) {
    throw new Error(
      `No active video model supports resolution=${resolution}, family=${family}, prefer_flash=${preferFlash}, include_reference_video=${includeRefVideo}.`
    );
  }

  videoCandidates.sort((a, b) => a.calc.cost_micro_yuan - b.calc.cost_micro_yuan);
  const chosen = videoCandidates[0];
  const singleShotCostMicro = chosen.calc.cost_micro_yuan;
  const videoBaseMicro = singleShotCostMicro * totalShots;

  // Keyframe image cost
  const totalKeyframes = totalShots * keyframesPerShot;
  let imageBreakdown = {
    model_id: null,
    model_name: "None",
    resolution: imageResolution,
    total_keyframes: 0,
    unit_price_cny: 0,
    base_cost_cny: 0,
    base_cost_formatted: "¥0.00",
  };
  let imageBaseMicro = 0;

  if (imageModelKey !== "none" && totalKeyframes > 0) {
    const imgModel = VERIFIED_MODELS.find((m) => m.family === imageModelKey && m.category === "IMAGE");
    const imgVariant = imgModel?.variants.find((v) => v.resolution === imageResolution);
    if (!imgModel || !imgVariant) {
      throw new Error(`Image model "${imageModelKey}" does not have a "${imageResolution}" variant.`);
    }
    const unitCalls = totalKeyframes;
    imageBaseMicro = imgVariant.price_micro_yuan * unitCalls;
    imageBreakdown = {
      model_id: imgModel.id,
      model_name: imgModel.name,
      resolution: imageResolution,
      billing_unit: imgVariant.billing_unit,
      total_keyframes: totalKeyframes,
      unit_price_cny: microToCnyNumber(imgVariant.price_micro_yuan),
      unit_price_formatted: formatCny(imgVariant.price_micro_yuan),
      base_cost_cny: microToCnyNumber(imageBaseMicro),
      base_cost_formatted: formatCny(imageBaseMicro),
      note:
        imageModelKey === "magic-mj"
          ? "Magic MJ outputs a 4-image grid per call; billed per keyframe call count above."
          : imageModelKey === "banana-3"
            ? "Banana 3 (香蕉 3) bills per individual generated image (up to 9 reference images)."
            : "LJ image2.6 bills per individual generated image.",
    };
  }

  const baseSubtotalMicro = videoBaseMicro + imageBaseMicro;
  const totalWithRetakesMicro = Math.round(baseSubtotalMicro * retakeFactor);
  const videoWithRetakesMicro = Math.round(videoBaseMicro * retakeFactor);
  const imageWithRetakesMicro = totalWithRetakesMicro - videoWithRetakesMicro;
  const costPerEpisodeMicro = Math.round(totalWithRetakesMicro / episodeCount);
  const suggestedTopupCny = Math.max(10, Math.ceil(totalWithRetakesMicro / MICRO_YUAN_PER_CNY / 10) * 10);

  // Official cloud baseline (video only, transparent reference)
  const officialBench = getOfficialBaseline(chosen.model.family, resolution, totalVideoSeconds);
  const officialVideoWithRetakesMicro = officialBench
    ? Math.round(officialBench.total_micro_yuan * retakeFactor)
    : null;
  const videoSavings = officialVideoWithRetakesMicro
    ? calcSavings(videoWithRetakesMicro, officialVideoWithRetakesMicro)
    : null;

  return {
    snapshot_date: SNAPSHOT_DATE,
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
      include_reference_video: includeRefVideo,
    },
    selected_video_model: {
      model_id: chosen.model.id,
      name: chosen.model.name,
      family: chosen.model.family,
      billing_unit: chosen.variant.billing_unit,
      unit_price_formatted:
        chosen.variant.billing_unit === "SECOND"
          ? `${formatCny(chosen.variant.price_micro_yuan)}/s`
          : `${formatCny(chosen.variant.price_micro_yuan)}/run`,
      segments_per_shot: chosen.calc.segments,
      billed_seconds_per_shot: chosen.calc.billed_seconds,
      cost_per_shot_cny: microToCnyNumber(singleShotCostMicro),
      cost_per_shot_formatted: formatCny(singleShotCostMicro),
      base_cost_cny: microToCnyNumber(videoBaseMicro),
      base_cost_formatted: formatCny(videoBaseMicro),
      cost_with_retakes_cny: microToCnyNumber(videoWithRetakesMicro),
      cost_with_retakes_formatted: formatCny(videoWithRetakesMicro),
    },
    image_keyframes: {
      ...imageBreakdown,
      cost_with_retakes_cny: microToCnyNumber(imageWithRetakesMicro),
      cost_with_retakes_formatted: formatCny(imageWithRetakesMicro),
    },
    totals: {
      base_subtotal_cny: microToCnyNumber(baseSubtotalMicro),
      base_subtotal_formatted: formatCny(baseSubtotalMicro),
      total_with_retakes_cny: microToCnyNumber(totalWithRetakesMicro),
      total_with_retakes_formatted: formatCny(totalWithRetakesMicro),
      total_with_retakes_usd_approx: microToUsdApprox(totalWithRetakesMicro),
      cost_per_episode_cny: microToCnyNumber(costPerEpisodeMicro),
      cost_per_episode_formatted: formatCny(costPerEpisodeMicro),
      suggested_topup_cny: suggestedTopupCny,
    },
    official_video_comparison: officialBench
      ? {
          provider: officialBench.provider,
          official_video_with_retakes_cny: microToCnyNumber(officialVideoWithRetakesMicro),
          official_video_with_retakes_formatted: formatCny(officialVideoWithRetakesMicro),
          ...videoSavings,
        }
      : null,
    platform_notes: [
      `Suggested top-up: ¥${suggestedTopupCny} (¥10 min top-up, WeChat Pay / Alipay, credits never expire).`,
      "Confirmed failed jobs are automatically refunded (¥0 cost), reducing real retake waste.",
      "No business license or invite code required. 5% lifetime referral credit program active.",
    ],
    links: {
      models: PLATFORM_INFO.models_url,
      api_docs: PLATFORM_INFO.api_docs_url,
    },
  };
}
