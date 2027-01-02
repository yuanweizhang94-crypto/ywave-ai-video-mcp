# ywave-ai-video-mcp — Live AI Video Pricing & 12h Health Routing MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784/badge.svg)](https://www.tensorblock.co/mcp/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784)
[![Free Web Calculator](https://img.shields.io/badge/Free%20Web%20Calculator-studio.imzyw.com%2Ftools-059669)](https://studio.imzyw.com/tools/seedance-cost-calculator?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)
[![M8ven Score](https://m8ven.ai/badge/mcp/yuanweizhang94-crypto-ywave-ai-video-mcp-ah38df?v=8ef33009774c24044caf1ada0fc33a49)](https://m8ven.ai/mcp/yuanweizhang94-crypto-ywave-ai-video-mcp-ah38df?s=readme)

[![MCP Server](https://img.shields.io/badge/MCP-stdio%20%7C%20Zero%20Deps-blue)](https://modelcontextprotocol.io)
[![npm version](https://img.shields.io/npm/v/ywave-ai-video-mcp)](https://www.npmjs.com/package/ywave-ai-video-mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)
[![Node >= 18](https://img.shields.io/badge/Node-%3E%3D18.0-brightgreen)](https://nodejs.org)
[![Seedance 2.6](https://img.shields.io/badge/Seedance%202.6-%240.032--%240.049%2Fs%20Stable%20Pools-orange)](https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)
[![Telegram Bot](https://img.shields.io/badge/Telegram-%40YWaveStudioBot%20(%2B5%25%20USDT)-26A5E4)](https://t.me/YWaveStudioBot)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Zero-dependency **Model Context Protocol (MCP)** server synced **2027-01-01** directly with live **`https://studio.imzyw.com/api/public/models`** (39 active models with real-time 12-hour success rates, average queue latency, and pool stability tags). Lets Cursor, Claude Desktop, Claude Code, Windsurf, Cline, and Codex compare live AI video API pricing across metered clouds and flat-rate pools, apply the **15-Second Break-Even Rule**, estimate multi-episode budgets, auto-route around volatile promo pools, and execute jobs via **`https://studio.imzyw.com/api/open/v1`**.

> ### 2027 Audited Stable Flat-Rate Pools (`$5` Trial + 10-Chain USDT/USDC `+5%` Bonus)
> - **Seedance 2.6 Pro 30s Flat (Stable · `model-1797839494588339`)**: `8.4 Cr` = **`$1.48/clip`** (`$0.049/s` @ `$89` USDT) / **`$1.75/clip`** (`$0.058/s` @ `$5` Card) — 720P up to 30s, 100% 12h SR, `8.9m` avg (~76%–90% lower than metered APIs)
> - **Seedance 2.6 Flash 30s Flat (`model-392334768842175204`)**: `3.8 / 5.6 Cr` = **`$0.67–$0.79` (480P) · `$0.99–$1.17` (720P, `$0.033–$0.039/s`)** — 100% 12h SR, `4.5m` avg (for `4–25s` shorts or reference videos, use `Flash Per-Sec` `0.22 Cr/s`, `3.1m` avg)
> - **HappyWan 45s Flat (Stable · `model-391156574416556714`)**: `7.8 / 10.2 / 12.6 Cr` = **`$1.38–$2.63`** for 45s single-take renders (480P / 720P / 1080P, `$0.031–$0.058/s`) — 100% 12h SR, `12.3m` avg
> - **MAGI 2.5 Promo 1080P 30s Flat (`model-396365914364173362`)**: `7.0 Cr` = **`$1.24–$1.46`** (`6.3m` avg, native 1080P + 10 ref videos + 1st/last frame; *elastic promo pool — anchor recurring budgets on stable pools*)
> - **Zero Subscriptions · Never-Expiring Credits · 100% Auto-Refund on Failed Jobs · Business Invoicing Available**

> ### Global Web Studio, 21-Node Canvas, `/apps` Creative Center & 16-Tool Hosted MCP (Updated 2027-01-02)
> - **21-Node Infinite Canvas (`/canvas`) + 9 Production Templates**: <https://studio.imzyw.com/canvas> — newly added **`Creative App` (`recipe_app`)** and **`Deep Video Replica` (`video_deconstruct`)** nodes, built-in **`char_4view_to_drama`** (Portrait → 4-View Sheet → 3-Shot Short Drama) and **`deep_replica_pipeline`** (Deep Video Replica → Cinema Render → CapCut Draft) templates, 30x parallel queue, and one-click CapCut `.zip` / DaVinci / Premiere `.fcpxml` & `.edl` export
> - **Creative Apps & Deep Video Replica Center (`/apps`)**: <https://studio.imzyw.com/apps> — **13 One-Click Creative Image Apps** (Character 4-View Sheet locked `16:9` from `0.08 Cr`, Virtual Outfit Try-On, Face Studio, Product Packshots), **2-Step Deep Video Replica** (`0.30 Cr` zero-upload browser keyframe breakdown + 6 dialogue languages: `EN / RU / ZH / JA / ES / TH`), **Prompt Optimizer** (`0.15 Cr`), and **0-Credit Browser-Local Privacy Face Shield** (Canvas 2D, 0 uploads)
> - **3 Neutral 2027 Multi-Provider Pricing Benchmarks**: [Seedance 2.6 Pricing (11 Providers)](https://studio.imzyw.com/compare/seedance-2-6-pricing) · [Kling 4.5 API Pricing (6 Providers)](https://studio.imzyw.com/compare/kling-4-5-api-pricing) · [HappyWan 45s API Pricing (6 Providers)](https://studio.imzyw.com/compare/happywan-45s-api-pricing) · [Interactive Cost Calculator](https://studio.imzyw.com/tools/seedance-cost-calculator)
> - **Official n8n Community Node (`n8n-nodes-ywave`)**: `npm install n8n-nodes-ywave` ([npmjs.com](https://www.npmjs.com/package/n8n-nodes-ywave) · [GitHub + 3 Free Templates](https://github.com/yuanweizhang94-crypto/n8n-nodes-ywave))
> - **Dedicated Single-Model Flat Pricing Sheets**: [Seedance 2.6 30s Flat ($1.48–$1.75)](https://studio.imzyw.com/models/seedance-2-6-30s-flat-rate) · [HappyWan 45s Flat ($1.38–$2.23)](https://studio.imzyw.com/models/happywan-45s-flat-rate) · [Kling 4.5 PAYG ($0.041–$0.120/s)](https://studio.imzyw.com/models/kling-4-5-pay-as-you-go) · [MAGI 2.5 Native 1080P ($1.24)](https://studio.imzyw.com/models/magi-2-5-1080p-flat-rate)
> - **China Domestic Portal (CN · `1 积分 = ¥1.00` · ¥10 起充永不过期 · 支持企业开票)**: [Live Model Square (`yw.ljvideo.cn/models`)](https://yw.ljvideo.cn/models) · [Open v1 API Docs (`yw.ljvideo.cn/api-docs`)](https://yw.ljvideo.cn/api-docs) · [CN Pricing & 1 Cr = ¥1.00 Comparison (`video.imzyw.com/yw-models`)](https://video.imzyw.com/yw-models) · [Deep Replica (`yw.ljvideo.cn/deep-replication`)](https://yw.ljvideo.cn/deep-replication) · [Canvas Workflow Guide (`yw.ljvideo.cn/help/canvas-workflow`)](https://yw.ljvideo.cn/help/canvas-workflow)
>   - **CN Live Rates (`2027-01-02` · `1 积分 = ¥1.00 RMB`)**: [Seedance 2.6 30s 720P `¥4.20`](https://yw.ljvideo.cn/models/model-1797839494588339) · [2.6 Flash 30s `¥1.90/¥2.80`](https://yw.ljvideo.cn/models/model-392334768842175204) · [HappyWan 45s `¥3.90/¥5.10/¥6.30`](https://yw.ljvideo.cn/models/model-391156574416556714) · [Seedance 2.5 30s `¥3.00/¥4.10`](https://yw.ljvideo.cn/models/model-383098755454392198) · [MAGI 2.5 1080P `¥3.50`](https://yw.ljvideo.cn/models/model-396365914364173362) · [Kling 4.5 `¥0.16/¥0.47/s`](https://yw.ljvideo.cn/models/model-390902319505469232) · [Seedance 2.0 Fast 15s `¥1.10`](https://yw.ljvideo.cn/models/model-380964836437125373)
> - **2027 Provider Cost Benchmark (Live Audited)**: <https://gpt.imzyw.com/guides/seedance-2-6-api-pricing-2027-genmagic-poyo-fal-ai-vs-ywave.html>
> - **Engineering Deep Dive on Hashnode (15-Second Break-Even Rule)**: <https://ywaveai.hashnode.dev/cutting-30-second-seedance-2-6-api-bills-by-80-the-15-second-break-even-rule-2027-provider-benchmark>
> - **Web Studio (Google One-Click Sign-In · No `+86` Phone · EN/RU)**: <https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp> — **Start from `$2` Micro Test (`9.6 Cr` Card / `10.08 Cr` 10-Chain USDT/USDC `+5%`) or `$5` Trial Pack (`24 Cr` / `25 Cr`)** · never-expiring credits · 100% auto-refund
> - **Free Browser AI Video Tools (Cinematic Prompt Studio · Shorts Safe-Zone · Storyboard & SRT · 0-Cr Privacy Face Shield)**: <https://studio.imzyw.com/tools> · <https://studio.imzyw.com/apps>
> - **Hosted 16-Tool Streamable HTTP MCP**: `https://studio.imzyw.com/api/mcp` · **Unified REST API**: `https://studio.imzyw.com/api/open/v1` · **Live 12h Health API**: `https://studio.imzyw.com/api/public/models`
> - **24/7 10-Chain Direct USDT/USDC Key Delivery (`+5%` Bonus Credits)**: <https://t.me/YWaveStudioBot>
> - **Z2U Buyer-Protected Escrow (`$8.99+`)**: <https://www.z2u.com/shop/ywshop>

---

## 2027 Provider Cost Benchmark (Live Audited Jan 1, 2027)

Published retail rates audited **2027-01-01** across **GenMagic (`genmagic.co`)**, **PoYo (`poyo.ai`)**, **WaveSpeedAI / fal.ai**, and **YWave Global Studio (`https://studio.imzyw.com/`)**. YWave USD ranges span its `$89` Studio 10-chain USDT/USDC (`+5%` bonus, `$0.1766/Cr`) tier to its `$5` Trial Card (`$0.2083/Cr`) tier. Full methodology & live telemetry: **[Seedance 2.6 API Pricing (2027): GenMagic vs PoYo vs fal.ai vs YWave](https://gpt.imzyw.com/guides/seedance-2-6-api-pricing-2027-genmagic-poyo-fal-ai-vs-ywave.html)** · **[Hashnode Engineering Breakdown](https://ywaveai.hashnode.dev/cutting-30-second-seedance-2-6-api-bills-by-80-the-15-second-break-even-rule-2027-provider-benchmark)**.

| Dimension | GenMagic (`genmagic.co`) | PoYo (`poyo.ai`) | WaveSpeedAI / fal.ai | YWave Global Studio (`studio.imzyw.com`) |
| :--- | :--- | :--- | :--- | :--- |
| **Billing Model** | Metered per second | Metered per second | Metered per second / serverless | **Hybrid: 15s / 30s / 45s Flat Pools + Per-Sec** |
| **Seedance 2.6 Flagship · 30s (720P)** | `$7.38` (`$0.246/s`) | `$7.59` (`$0.253/s`) | `$10.26–$15.15` (`$0.342–$0.505/s`) | **`$1.48–$1.75`** (`8.4 Cr` flat · **`$0.049–$0.058/s`**) |
| **Seedance 2.6 Flash · 30s (720P)** | `$2.97` (`$0.099/s`) | `$3.06` (`$0.102/s`) | `$2.16–$6.09` (`$0.072–$0.203/s`) | **`$0.99–$1.17`** (`5.6 Cr` flat · **`$0.033–$0.039/s`** · 480P `$0.67–$0.79`) |
| **45s Single-Take Pool** | Metered only | Metered only | Metered only | **HappyWan 45s Flat: `$1.38–$2.63`** (480P / 720P / 1080P) |
| **30 × 30s 720P Episode Cost** | `$221.40` | `$227.70` | `$307.80–$454.50` | **`$44.50–$52.50`** Pro Flat · **`$29.67`** Flash Flat |
| **Credit Expiration & Refunds** | PAYG | Prepaid | fal.ai prepaid credits expire after **365 days** | **Credits never expire · 100% auto-refund on failure** |
| **Hosted MCP & API** | REST API | REST API | REST / SDKs | **16-Tool Hosted MCP (`/api/mcp`) + Open REST API + Infinite Canvas** |
| **Payment & Invoicing** | Card | Card | Card / Enterprise | **`$5` Trial Card/Apple Pay + 10-Chain USDT/USDC (`+5%`) · Business Invoices** |

> **Objective Latency & SLA Trade-Off**: YWave flat-rate pools run on asynchronous batch queues (**`3–12 min` average**; 100% 12-hour live completion rate across core pools on Jan 1, 2027). **Do not use YWave flat-rate queues for `<60s` real-time synchronous consumer UX or strict US data-residency compliance** — for sub-minute interactive pipelines or US-cloud SLA mandates, choose **`fal.ai`** or official cloud APIs.

---

## 15-Second Break-Even Routing Rule

Flat-rate billing is not automatically cheaper for every shot length — route programmatically by duration and reference inputs:

| Workload / Shot Profile | Optimal Route | Math / Break-Even Threshold | Typical Cost & Latency |
| :--- | :--- | :--- | :--- |
| **Seedance 2.6 Pro · `10–14s`** *(or needs 1–10 ref videos)* | `Seedance 2.6 Pro (Per-Sec)` (`model-392314331259042377`) | `0.58 Cr/s` × `10–14s` = `5.80–8.12 Cr` (`< 8.4 Cr`) | `$1.02–$1.69` · `7.1m` avg |
| **Seedance 2.6 Pro · `15–30s`** *(image/audio refs)* | `Seedance 2.6 Pro 30s Flat (Stable)` (`model-1797839494588339`) | **`8.4 / 0.58 = 14.48s` → `≥15s` flat always wins** (seconds 16–30 cost `$0.00` extra) | **`$1.48–$1.75`** (`$0.049–$0.058/s`) · `8.9m` avg |
| **Seedance 2.6 Flash · `4–25s`** *(or 1st/last frame / ref videos)* | `Seedance 2.6 Flash (Per-Sec)` (`model-392400771926196214`) | `0.22 Cr/s` 720P (`5.6 / 0.22 = 25.45s`) · `0.18 Cr/s` 480P (`21.11s`) | `$0.032–$0.046/s` · **`3.1m` avg** (faster & cheaper) |
| **Seedance 2.6 Flash · `26–30s`** *(uncut batch)* | `Seedance 2.6 Flash (Flat Rate)` (`model-392334768842175204`) | `3.8 Cr` (480P) / `5.6 Cr` (720P) flat cap | **`$0.67–$1.17`** (`$0.022–$0.039/s`) · `4.5m` avg |
| **Uncut `31–45s` Long Take** | `HappyWan 45s Flat (Stable)` (`model-391156574416556714`) | `7.8 / 10.2 / 12.6 Cr` flat (480P / 720P / 1080P) | **`$1.38–$2.63`** (`$0.031–$0.058/s`) · `12.3m` avg |
| **External Metered Crossover** | `Seedance 2.6 Pro 30s Flat` vs GenMagic / PoYo / fal.ai | Beats GenMagic (`$0.246/s`) & PoYo (`$0.253/s`) past **`6–7s`**; beats fal.ai (`$0.505/s`) past **`3–4s`** | **30 clips: `$44.50–$52.50`** vs **`$221.40–$454.50`** |

---

## Option A — Zero-Install Hosted 16-Tool MCP + 21-Node Infinite Canvas & `/apps` Center

Connect Claude Code, Cursor, Codex, or Antigravity directly to our hosted **16-tool Streamable HTTP MCP Server** (`https://studio.imzyw.com/api/mcp`) paired with the browser **[21-Node Infinite Canvas](https://studio.imzyw.com/canvas)** (**9 Production Templates**, newly added **`Creative App`** and **`Deep Video Replica`** nodes, built-in `char_4view_to_drama` and `deep_replica_pipeline` workflows, 30x parallel queue, and one-click **CapCut `.zip` / DaVinci Resolve / Premiere `.fcpxml` / `.edl`** timeline export). One never-expiring credit balance powers Web Studio, Infinite Canvas, `/apps`, Open REST API, and Hosted MCP.

### Creative Apps & Deep Video Replica Center ([`studio.imzyw.com/apps`](https://studio.imzyw.com/apps))

- **13 One-Click Creative Image Apps** *(from `0.08 Cr` on `YW Image 2.6 Fast` 1K)*: Character Sheets (**Character 4-View Sheet locked `16:9`**, Character 3-View Sheet, Face 3-View Reference), E-Commerce (**Virtual Outfit Try-On**, Garment Fabric Redesign, Product White-BG Angles, Product In-Use Lifestyle), **Face Studio** (Dual Face Fusion, One-Click Face Swap, Model Face & Hair Swap), Style & Realism (Chibi / Q-Style Cover, Photorealistic Portrait, AI Photo Retouch & Relight).
- **2-Step Deep Video Replica (`0.30 Cr`)**: Zero-upload browser keyframe breakdown (4–60s video → local keyframes), 5 remix strategies (1:1 Faithful Replica, Subject Swap, Product Swap, Style Transfer, Hook & Pacing Remix), **6 dialogue languages (`EN / RU / ZH / JA / ES / TH`)**, smart fallback from direct video refs to keyframe grids for lower-cost flat-rate pools, and direct handoff to the `deep_replica_pipeline` canvas template.
- **Prompt Optimizer (`0.15 Cr`)**: One-click reverse-prompting and cinematic prompt structuring in Web Studio & Canvas (100% auto-refund on failure).
- **0-Credit Browser-Local Privacy Face Shield**: 100% client-side **Canvas 2D** privacy masking with **0 uploads** and **0 credits** before sending portraits to external video pipelines.

```json
{
  "mcpServers": {
    "ywave-canvas": {
      "type": "http",
      "url": "https://studio.imzyw.com/api/mcp",
      "headers": {
        "Authorization": "Bearer yw_live_YOUR_ACCESS_KEY"
      }
    }
  }
}
```

Explore all 9 live templates free at **[studio.imzyw.com/canvas](https://studio.imzyw.com/canvas)** · Try the Creative Apps & Deep Replica Center at **[studio.imzyw.com/apps](https://studio.imzyw.com/apps)** · Full EN/RU docs at **[studio.imzyw.com/guide](https://studio.imzyw.com/guide)**.

---

## Option B — Local Zero-Dependency stdio MCP (11 Tools)

Requires **Node.js 18+**. Zero `npm install`, zero API key needed for pricing/health/snippet tools:

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "npx",
      "args": ["-y", "ywave-ai-video-mcp"]
    }
  }
}
```

### Pricing, Health & Codegen Tools (No API Key Required)

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `compare_ai_video_pricing` | Rank live YWave routes (per-second vs flat) and compare vs metered clouds (GenMagic `$0.246/s`, PoYo `$0.253/s`, fal.ai `~$0.505/s`). | `duration_seconds`, `resolution`, `family`, `pack`, `include_reference_video`, `exclude_volatile` |
| `estimate_short_drama_budget` | Calculate exact credit & USD budgets across episodes, shots, keyframes (`YW Image 2.6 Fast` / `Nano Banana 3`), and retake factors. | `episode_count`, `episode_duration_seconds`, `shots_per_episode`, `keyframes_per_shot`, `retake_factor`, `image_model`, `pack`, `exclude_volatile` |
| `list_ywave_models` | Query live **`https://studio.imzyw.com/api/public/models`** (39 models) with 12h `health.successRate`, `health.avgDurationSec`, stability tags, and `volatilePool` filtering. | `category`, `query`, `active_only`, `exclude_volatile`, `min_success_rate`, `include_full_catalog`, `offline_only` |
| `generate_api_snippet` | Output runnable `python`, `node`, or `curl` snippets targeting **`https://studio.imzyw.com/api/open/v1`** with optional live 12h health check & `Idempotency-Key`. | `language`, `protocol`, `model_id`, `duration_seconds`, `resolution`, `aspect_ratio`, `include_health_check`, `prompt` |

### Direct Executable API Tools (Requires `YWAVE_API_KEY`)

Defaults to **`https://studio.imzyw.com/api/open/v1`**. Set `YWAVE_API_BASE` to target any Open v1-compatible gateway. Without `YWAVE_API_KEY`, tools return clear setup links instead of crashing.

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `ywave_check_balance` | Fetch live account credits (`GET /balance`). | `region` |
| `ywave_upload_media` | Upload local image/video/audio (`POST /media/upload`) and return `storageKey`. | `file_path`, `region` |
| `ywave_generate_image` | Generate keyframes with optional local `ref_image_paths` auto-upload (`wait=true` downloads output). | `prompt`, `model`, `resolution`, `aspect_ratio`, `ref_image_paths`, `dry_run`, `wait`, `output_dir` |
| `ywave_generate_video` | Generate clips with auto-uploaded first/last frames & reference media (`Seedance 2.6 Flash` default). | `prompt`, `model`, `resolution`, `duration`, `first_frame_path`, `last_frame_path`, `ref_image_paths`, `dry_run`, `wait`, `output_dir` |
| `ywave_generate_audio` | Generate dubbing / voiceover via `Seed Audio 1.5`. | `text`, `prompt`, `voice`, `model`, `dry_run`, `wait`, `output_dir` |
| `ywave_enhance_video` | Upscale video to `720p`/`1080p`/`2k`/`4k`. | `video_path` or `storage_key`, `resolution`, `dry_run`, `wait`, `output_dir` |
| `ywave_get_run` | Poll a single run (`GET /runs/{runId}`) and optionally download the finished asset. | `run_id`, `wait`, `output_path`, `poll_interval_ms`, `timeout_ms` |

> **Looking for the Chinese-first open-source studio kit** (Web workspace, resumable batch storyboard CLI, subtitle removal, and `ywave-drama-pipeline` Agent Skill)? Check out [`ywave-studio-kit`](https://github.com/yuanweizhang94-crypto/ywave-studio-kit), or inspect live CN domestic rates (`1 积分 = ¥1.00 RMB`) at [yw.ljvideo.cn/models](https://yw.ljvideo.cn/models), [yw.ljvideo.cn/api-docs](https://yw.ljvideo.cn/api-docs), and [video.imzyw.com/yw-models](https://video.imzyw.com/yw-models).

### China Domestic Line (`YWAVE_REGION=cn` · `1 积分 = ¥1.00 RMB`, Live 2027-01-02)

| Model (CN Public SSR Page) | Model ID | CN Domestic Rate (`1 积分 = ¥1.00`) |
| :--- | :--- | :--- |
| [Seedance 2.6 Pro 30s Flat (720P)](https://yw.ljvideo.cn/models/model-1797839494588339) | `model-1797839494588339` | **`¥4.20` / clip** (`4.20 积分`) |
| [Seedance 2.6 Flash 30s Flat (480P / 720P)](https://yw.ljvideo.cn/models/model-392334768842175204) | `model-392334768842175204` | **`¥1.90` / `¥2.80`** (`1.90 / 2.80 积分`) |
| [HappyWan 45s Flat (480P / 720P / 1080P)](https://yw.ljvideo.cn/models/model-391156574416556714) | `model-391156574416556714` | **`¥3.90` / `¥5.10` / `¥6.30`** |
| [Seedance 2.5 30s Flat (480P / 720P)](https://yw.ljvideo.cn/models/model-383098755454392198) | `model-383098755454392198` | **`¥3.00` / `¥4.10`** |
| [MAGI 2.5 Promo 1080P 30s Flat](https://yw.ljvideo.cn/models/model-396365914364173362) | `model-396365914364173362` | **`¥3.50` / clip** *(elastic promo pool)* |
| [Kling 4.5 (480P / 1080P Per-Sec)](https://yw.ljvideo.cn/models/model-390902319505469232) | `model-390902319505469232` | **`¥0.16` / `¥0.47` per sec** |
| [Seedance 2.0 Fast 15s Flat (720P)](https://yw.ljvideo.cn/models/model-380964836437125373) | `model-380964836437125373` | **`¥1.10` / clip** |

Full CN comparison & `1 积分 = ¥1.00` conversion sheet: [video.imzyw.com/yw-models](https://video.imzyw.com/yw-models) · CN API docs: [yw.ljvideo.cn/api-docs](https://yw.ljvideo.cn/api-docs).

---

## Prepaid Credit Packs & Payments (Never Expire)

| Pack | Price (USD) | Card / Apple Pay Credits | 10-Chain USDT/USDC (`+5%`) Credits | Effective Rate (USDT/USDC – Card) |
| :--- | ---: | ---: | ---: | ---: |
| **Trial Pack** | **`$5`** | `24 Cr` | `25 Cr` | `$0.2000 – $0.2083/Cr` |
| **Starter Pack** | `$15` | `75 Cr` | `79 Cr` | `$0.1899 – $0.2000/Cr` |
| **Creator Pack** | `$39` | `200 Cr` | `210 Cr` | `$0.1857 – $0.1950/Cr` |
| **Studio Volume Pack** | `$89` | `480 Cr` | `504 Cr` | **`$0.1766 – $0.1854/Cr`** |

- **Google One-Click Sign-In · Start from `$2` (`9.6 Cr` Card/Apple Pay or `10.08 Cr` 10-Chain Direct USDT/USDC `+5%` bonus)** — custom integer top-ups `$2–$500` via Creem Card/Apple Pay or `$2–$1,000` via 0%-fee 10-Chain Direct USDT (`TRC20 / BEP20 / Arbitrum / Polygon / Solana`) + USDC (`Base / Arbitrum / Polygon / Solana / BEP20`) on `studio.imzyw.com` or 24/7 via `@YWaveStudioBot`
- **Z2U Buyer-Protected Escrow** (`$8.99+` at `https://www.z2u.com/shop/ywshop`)
- **No monthly subscription · Never-expiring credits · 100% auto-refund on failed/moderated jobs · No `+86` phone · Business invoicing available (tax borne by client).**

---

## Live Model Pricing Snapshot (Audited 2027-01-01 · 39 Live Models)

Sampled live from `https://studio.imzyw.com/api/public/models` on **2027-01-01**. USD ranges show `$89` Studio USDT (`$0.1766/Cr`) to `$5` Trial Card (`$0.2083/Cr`).

| Model | Live Model ID | Spec & Reference Limits | Credit Price | USD Range (`$89` USDT – `$5` Card) | Live 12h Health & Pool |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Seedance 2.6 Pro 30s Flat (Stable)** | `model-1797839494588339` | 720P · 5–30s · 30 img / 0 vid / 10 aud | **720P `8.4 Cr/clip`** | **`$1.48–$1.75/clip`** (`$0.049–$0.058/s`) | `Stable · 100% SR · 8.9m avg` |
| **Seedance 2.5 30s Flat (Best Value)** | `model-383098755454392198` | 480P / 720P · 4–30s · 30 img / 0 vid / 10 aud | **480P `5.8` · 720P `8.2 Cr/clip`** | **`$1.02–$1.21` / `$1.45–$1.71`** | `Stable · 100% SR · 8.4m avg` |
| **Seedance 2.6 Flash (Flat Rate)** | `model-392334768842175204` | 480P / 720P · 4–30s · 10 img / 0 vid / 5 aud | **480P `3.8` · 720P `5.6 Cr/clip`** | **`$0.67–$0.79` / `$0.99–$1.17`** | `Fast & Stable · 100% SR · 4.5m avg` |
| **Seedance 2.6 Flash (Per-Sec)** | `model-392400771926196214` | 480P / 720P · 4–30s · 10 img / 5 vid / 5 aud + 1st/last | **480P `0.18/s` · 720P `0.22/s`** | **`$0.032–$0.046/s`** *(best for 4–25s)* | `Fastest & Stable · 100% SR · 3.1m avg` |
| **Seedance 2.6 Pro (Per-Sec)** | `model-392314331259042377` | 720P · 10–30s · 30 img / 10 vid / 10 aud | **720P `0.58 Cr/s`** | **`$0.102–$0.121/s`** *(best for 10–14s / ref vid)* | `Stable · 100% SR · 7.1m avg` |
| **HappyWan 45s Flat (Stable)** | `model-391156574416556714` | 480P / 720P / 1080P · 5–45s · 50 img / 0 vid / 10 aud | **`7.8` / `10.2` / `12.6 Cr/clip`** | **`$1.38–$1.63` / `$1.80–$2.13` / `$2.23–$2.63`** | `Stable · 100% SR · 12.3m avg` |
| **HappyWan (Per-Sec)** | `model-388373234946412546` | 480P / 720P / 1080P · 10–45s · 50 img / 10 vid / 10 aud | **`0.198` / `0.288` / `0.522 Cr/s`** | **`$0.035–$0.109/s`** | `Stable · 100% SR · 7.4m avg` |
| **Kling 4.5 (Per-Sec)** | `model-390902319505469232` | 480P / 1080P · 4–45s · 9 img + 1st/last | **480P `0.232/s` · 1080P `0.6815/s`** | **`$0.041–$0.142/s`** | `Stable · 100% SR · 13.3m avg` |
| **PixVerse V7 (Up to 60s)** | `model-1797423901545409` | 480P / 720P / 1080P · 10–60s · 30 img / 5 aud | **`0.1755` / `0.3159` / `0.5265 Cr/s`** | **`$0.031–$0.110/s`** *(up to 60s)* | `Stable · 100% SR · 6.0m avg` |
| **Seedance 2.0 Fast 15s Flat (Value)** | `model-380964836437125373` | 720P · 4–15s · 9 img / 0 vid / 3 aud | **720P `2.2 Cr/clip`** | **`$0.39–$0.46/clip`** (`$0.026–$0.031/s`) | `Stable · 100% SR · 5.4m avg` |
| **YW Image 2.6 Fast** | `model-102055135080873991` | Keyframe image (1K / 2K / 4K) | **1K `0.04` · 2K `0.06` · 4K `0.10`** | **`$0.007–$0.021/img`** | `Fastest & Stable · 100% SR · 0.4m avg` |
| **Nano Banana 3** | `model-1796815661017002` | High-fidelity image (1K / 2K / 4K) | **1K `0.39` · 2K `0.52` · 4K `0.78`** | **`$0.069–$0.163/img`** | `Fastest & Stable · 100% SR · 0.8m avg` |
| *MAGI 2.5 Promo (1080P · 30s Flat)* | `model-396365914364173362` | *Native 1080P · 4–30s · 50 img / 10 vid / 10 aud + 1st/last* | *1080P `7.0 Cr/clip`* | *`$1.24–$1.46/clip` (`$0.041–$0.049/s`)* | *`Elastic promo pool (volatilePool) · 100% SR · 6.3m avg`* |

## Testing

```bash
npm test
```

## Related Tools

- [Official n8n Community Node (`n8n-nodes-ywave` · npm & 3 Free Templates)](https://github.com/yuanweizhang94-crypto/n8n-nodes-ywave) ([npmjs.com/package/n8n-nodes-ywave](https://www.npmjs.com/package/n8n-nodes-ywave))
- [ComfyUI Custom Nodes (`ComfyUI-YWave` · Published on Comfy Registry)](https://github.com/yuanweizhang94-crypto/ComfyUI-YWave)
- [n8n Native HTTP Video Workflows (`ywave-n8n-video-workflows`)](https://github.com/yuanweizhang94-crypto/ywave-n8n-video-workflows)
- [YWave Studio Kit — Batch Drama Storyboard, CLI & Agent Skill (`ywave-studio-kit`)](https://github.com/yuanweizhang94-crypto/ywave-studio-kit)
- [API Starter Kit (`ywave-seedance-api-starter`)](https://github.com/yuanweizhang94-crypto/ywave-seedance-api-starter)
- [Zero-Dependency Python Cost CLI (`seedance-cost-cli`)](https://github.com/yuanweizhang94-crypto/seedance-cost-cli)
- [Interactive Web Cost Calculator](https://yuanweizhang94-crypto.github.io/seedance-2-5-cost-calculator/)
- [2027 Multi-Provider Benchmarks: Seedance 2.6 · Kling 4.5 · HappyWan 45s](https://studio.imzyw.com/compare/seedance-2-6-pricing) ([Kling 4.5](https://studio.imzyw.com/compare/kling-4-5-api-pricing) · [HappyWan 45s](https://studio.imzyw.com/compare/happywan-45s-api-pricing))

## Flagship Guides & Live Platform (2027)

- [2027 Provider Cost Benchmark: GenMagic vs PoYo vs fal.ai vs YWave Global Studio (Live Audited Jan 1, 2027)](https://gpt.imzyw.com/guides/seedance-2-6-api-pricing-2027-genmagic-poyo-fal-ai-vs-ywave.html)
- [Hashnode Engineering Article: Cutting 30-Second Seedance 2.6 API Bills by 80% & The 15-Second Break-Even Rule](https://ywaveai.hashnode.dev/cutting-30-second-seedance-2-6-api-bills-by-80-the-15-second-break-even-rule-2027-provider-benchmark)
- [YWave Global Studio — 21-Node Infinite Canvas, `/apps` Creative Center, Start from $5 (24 Cr Card / 25 Cr 10-Chain Direct USDT/USDC +5%)](https://studio.imzyw.com/)
- [Creative Apps & Deep Video Replica Center (13 Apps from 0.08 Cr · 0.30 Cr Deep Replica · 0-Cr Privacy Face Shield)](https://studio.imzyw.com/apps)
- [21-Node Infinite Canvas + 9 Production Templates (`char_4view_to_drama` · `deep_replica_pipeline`)](https://studio.imzyw.com/canvas)
- [English 2027 Guide: Stable, Fast Flat-Rate Seedance 2.6 Flash ($0.67/30s), 720P, 2.5 & HappyWan 45s](https://gpt.imzyw.com/guides/buy-seedance-2-6-kling-credits-5-dollar-trial-5-chain-usdt-2027.html)
- [Руководство 2027 (RU): Оплата Seedance 2.6 в USDT (5 сетей, TRC20 без комиссии) и пробный пакет $5](https://gpt.imzyw.com/guides/oplata-seedance-2-6-usdt-5-setey-probnyy-paket-5-dollarov-2027-ru.html)
- [Hosted 16-Tool Streamable HTTP MCP Endpoint & Docs](https://studio.imzyw.com/api)

## License

[MIT](./LICENSE)
