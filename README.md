# ywave-ai-video-mcp — Live AI Video Pricing & 12h Health Routing MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784/badge.svg)](https://www.tensorblock.co/mcp/servers/github-yuanweizhang94-crypto-ywave-ai-video-mcp-2f91f784)
[![M8ven Score](https://m8ven.ai/badge/mcp/yuanweizhang94-crypto-ywave-ai-video-mcp-ah38df?v=8ef33009774c24044caf1ada0fc33a49)](https://m8ven.ai/mcp/yuanweizhang94-crypto-ywave-ai-video-mcp-ah38df?s=readme)

[![MCP Server](https://img.shields.io/badge/MCP-stdio%20%7C%20Zero%20Deps-blue)](https://modelcontextprotocol.io)
[![npm version](https://img.shields.io/npm/v/ywave-ai-video-mcp)](https://www.npmjs.com/package/ywave-ai-video-mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)
[![Node >= 18](https://img.shields.io/badge/Node-%3E%3D18.0-brightgreen)](https://nodejs.org)
[![Seedance 2.6](https://img.shields.io/badge/Seedance%202.6-%240.032--%240.049%2Fs%20Stable%20Pools-orange)](https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)
[![Telegram Bot](https://img.shields.io/badge/Telegram-%40YWaveStudioBot%20(%2B5%25%20USDT)-26A5E4)](https://t.me/YWaveStudioBot)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Zero-dependency **Model Context Protocol (MCP)** server synced **2027-01-01** directly with live **`https://studio.imzyw.com/api/public/models`** (with built-in 12-hour success rate, average render time, and stability tags). Lets Cursor, Claude Desktop, Windsurf, and Cline compare live AI video credit pricing, estimate multi-episode short-drama budgets, auto-route around busy/volatile pools, and generate runnable code snippets for **`https://studio.imzyw.com/api/open/v1`**.

> ### 🔥 2027 Stable Flagship Flat-Rate Pools (`$5` Trial Pack + 5-Chain USDT `+5%` Bonus)
> - **Seedance 2.6 Pro 30s Flat (`model-1797839494588339`)**: 720P flat-rate up to 30s (`8.40 Cr ≈ $1.48 USDT` → `$0.049/s`)
> - **Seedance 2.6 Flash (`model-392334768842175204` / Per-Sec `model-392400771926196214`)**: 480P `$0.67` · 720P `$0.99` flat (or `$0.032–$0.039/s`, ~2–5 min avg)
> - **HappyWan 45s Flat (`model-391156574416556714`)**: 480P `$1.38` · 720P `$1.80` · Native 1080P `$2.23` for up to 45s
> - **MAGI 2.5 Native 1080P 30s (`model-396365914364173362`)**: Native 1080P with up to 10 reference videos · 100% auto-refund on failure · never-expiring credits.

> ### 🚀 Global Web Studio, Unified REST API & Instant Key Delivery (EN/RU)
> - 🌍 **Web Studio (No +86 Phone · EN/RU)**: <https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
> - ⚡ **Unified REST API Base**: `https://studio.imzyw.com/api/open/v1` · **Live 12h Health API**: `https://studio.imzyw.com/api/public/models`
> - 🤖 **24/7 USDT Key Delivery (`+5% Bonus Credits`)**: <https://t.me/YWaveStudioBot>
> - 🔑 **API Pricing & Benchmark Guide**: <https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
> - 📚 **English Tutorials**: <https://gpt.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
> - 🛡️ **Z2U Buyer-Protected Escrow (`$8.99+`)**: <https://www.z2u.com/shop/ywshop>

---


> **NEW (Dec 31, 2026) — Zero-Install Remote MCP + Browser Infinite Canvas**: Connect Claude Code, Cursor, Codex, or Antigravity directly to our hosted **16-tool Streamable HTTP MCP Server** (`https://studio.imzyw.com/api/mcp`) paired with the live **[Infinite Canvas](https://studio.imzyw.com/canvas)** (19 node types, 30x parallel queue, and one-click **CapCut `.zip` / DaVinci Resolve / Premiere `.fcpxml` / `.edl`** timeline export). Credits never expire, auto-refund on failure, instant Email + Password signup, Card / Apple Pay / 0% USDT (`+5%` bonus).
>
> ```json
> {
>   "mcpServers": {
>     "ywave-canvas": {
>       "type": "http",
>       "url": "https://studio.imzyw.com/api/mcp",
>       "headers": { "Authorization": "Bearer yw_live_YOUR_ACCESS_KEY" }
>     }
>   }
> }
> ```
> Explore live templates free at **[studio.imzyw.com/canvas](https://studio.imzyw.com/canvas)** · Full EN/RU guide at **[studio.imzyw.com/guide](https://studio.imzyw.com/guide)**.


## Quick Setup (Cursor / Claude Desktop / Windsurf / Cline)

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

## Available MCP Tools (11 Tools — Planning + Live Execution)

### Pricing, Health & Codegen (No API Key Required)

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `compare_ai_video_pricing` | Rank live YWave routes (per-second vs flat) and compare vs Western APIs ($0.17–$0.23/s). | `duration_seconds`, `resolution`, `family`, `pack`, `include_reference_video`, `exclude_volatile` |
| `estimate_short_drama_budget` | Calculate exact credit & USD budgets across episodes, shots, keyframes (`YW Image 2.6 Fast` / `Nano Banana 3`), and retake factors. | `episode_count`, `episode_duration_seconds`, `shots_per_episode`, `keyframes_per_shot`, `retake_factor`, `image_model`, `pack`, `exclude_volatile` |
| `list_ywave_models` | Query live **`https://studio.imzyw.com/api/public/models`** with 12h `health.successRate`, `health.avgDurationSec`, `statusNote` (`Fastest & Stable` / `Stable` / `Flash pool · May pause`), and `volatilePool` filtering. | `category`, `query`, `active_only`, `exclude_volatile`, `min_success_rate`, `include_full_catalog`, `offline_only` |
| `generate_api_snippet` | Output runnable `python`, `node`, or `curl` snippets targeting **`https://studio.imzyw.com/api/open/v1`** with optional live 12h health check & `Idempotency-Key`. | `language`, `protocol`, `model_id`, `duration_seconds`, `resolution`, `aspect_ratio`, `include_health_check`, `prompt` |

### Direct Executable API Tools (Requires `YWAVE_API_KEY`)

Defaults to **`https://studio.imzyw.com/api/open/v1`**. Set `YWAVE_REGION=cn` to route to Mainland China **`https://yw.ljvideo.cn/api/open/v1`**, or `YWAVE_API_BASE` for any Open v1-compatible gateway. Without `YWAVE_API_KEY`, tools return clear setup links instead of crashing.

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `ywave_check_balance` | Fetch live account credits (`GET /balance`). | `region` |
| `ywave_upload_media` | Upload local image/video/audio (`POST /media/upload`) and return `storageKey`. | `file_path`, `region` |
| `ywave_generate_image` | Generate keyframes with optional local `ref_image_paths` auto-upload (`wait=true` downloads output). | `prompt`, `model`, `resolution`, `aspect_ratio`, `ref_image_paths`, `dry_run`, `wait`, `output_dir` |
| `ywave_generate_video` | Generate clips with auto-uploaded first/last frames & reference media (`Seedance 2.6 Flash` default). | `prompt`, `model`, `resolution`, `duration`, `first_frame_path`, `last_frame_path`, `ref_image_paths`, `dry_run`, `wait`, `output_dir` |
| `ywave_generate_audio` | Generate dubbing / voiceover via `Seed Audio 1.5`. | `text`, `prompt`, `voice`, `model`, `dry_run`, `wait`, `output_dir` |
| `ywave_enhance_video` | Upscale video to `720p`/`1080p`/`2k`/`4k`. | `video_path` or `storage_key`, `resolution`, `dry_run`, `wait`, `output_dir` |
| `ywave_get_run` | Poll a single run (`GET /runs/{runId}`) and optionally download the finished asset. | `run_id`, `wait`, `output_path`, `poll_interval_ms`, `timeout_ms` |

> **Looking for the Chinese-first full studio kit** (Web workspace, batch storyboard CLI with resume, subtitle removal, and `ywave-drama-pipeline` Agent Skill)? Check out [`ywave-studio-kit`](https://github.com/yuanweizhang94-crypto/ywave-studio-kit).

---

## Prepaid Credit Packs & Payments

| Pack | Price (USD) | Credits | Effective Rate |
| :--- | ---: | ---: | ---: |
| **Starter Pack** | `$15` | `75 Credits` | `$0.200/cr` |
| **Creator Pack** | `$39` | `200 Credits` | `$0.195/cr` |
| **Studio Volume Pack** | `$89` | `480 Credits` | `$0.185/cr` *(default)* |

- **Credit/Debit Card & Apple Pay** (Checkout on `studio.imzyw.com`)
- **On-Chain USDT (`+5% Bonus Credits`, Web & `@YWaveStudioBot` 24/7 instant key delivery)**
- **Z2U Escrow (`$8.99+` at `https://www.z2u.com/shop/ywshop`)**
- Credits never expire · No +86 phone · No monthly subscription · 100% auto-refund on failed jobs.

---

## Live Model Pricing Snapshot (2026-12-28 · Studio Pack `$0.1854/cr`)

| Model | Live Model ID | Spec | Credit Price | Approx. USD | Stability Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **★ Seedance 2.6 Native 1080P (Flat)** | `model-396607063372597160` | **Native 1080P** · 4–30s, 30 img + 10 vid + 10 aud (no 1st/last frame) | **1080P `8.60/clip`** (CN `¥4.30`) | **`$1.52 USDT +5% / $1.59 Card`** (`$0.051/s`) | `Elastic promo pool · ~15m avg` |
| **Seedance 2.6 Flash (Per-Sec)** | `model-392400771926196214` | 4–30s, 10 img + 5 vid + 5 aud | **480P `0.20/s` · 720P `0.24/s`** | **`$0.037–$0.044/s`** *(75%–80% off)* | `Fastest & Stable` |
| **Seedance 2.6 Flash (Flat Rate)** | `model-392334768842175204` | 4–30s, no ref video | **480P `3.80` · 720P `6.00`** | **`~$0.70 / ~$1.11`** *(>=20s / >=26s)* | `Fastest & Stable` |
| **Seedance 2.6 Pro (Per-Sec)** | `model-392314331259042377` | 10–30s, 30 img + 10 vid + 10 aud | **720P `0.66/s`** | **`~$0.122/s`** | `Fastest & Stable` |
| **Seedance 2.6 Pro Saver (Flat)** | `model-1797839494588339` | 5–30s, 30 img + 10 vid + 10 aud | **720P `10.00/clip`** | **`~$1.85/clip`** *(>=16s vs Pro Per-Sec)* | `Stable · Longer queue` |
| **HappyWan Promo (Flat)** | `model-395663641099104262` | 2–45s, no ref video | **480P `2.30` · 720P `4.60`** | **`~$0.43 / ~$0.85`** | `Flash pool · May pause` |
| **HappyWan (Per-Sec)** | `model-388373234946412546` | 10–45s, 50 img + 10 vid + 10 aud | **480P `0.216/s` · 720P `0.324/s` · 1080P `0.54/s`** | **`$0.040–$0.100/s`** | `Stable` |
| **HappyWan Flat (Image/Text)** | `model-391156574416556714` | 5–45s, no ref video | **480P `8.05` · 720P `14.95`** | **`~$1.49 / ~$2.77`** *(480P >=38s)* | `Stable · Longer queue` |
| **Kling 4.5 (Per-Sec)** | `model-390902319505469232` | 4–45s, first/last frame | **480P `0.232/s` · 1080P `0.6815/s`** | **`$0.043 / $0.126/s`** | `Busy · May retry` |
| **PixVerse V7** | `model-1797423901545409` | 10–60s single shot | **480P `0.1553/s` · 720P `0.2795/s` · 1080P `0.4658/s`** | **`$0.029–$0.086/s`** | `Fastest & Stable` |
| **YW Image 2.6 Fast** | `model-102055135080873991` | Keyframe image | **1K `0.04` · 2K `0.06` · 4K `0.10`** | **`$0.007–$0.019/img`** | `Fastest & Stable` |
| **Nano Banana 3** | `model-1796815661017002` | High-fidelity image | **1K `0.345` · 2K `0.46` · 4K `0.69`** | **`$0.064–$0.128/img`** | `Fastest & Stable` |

## Testing

```bash
npm test
```

## Related Tools

- [Interactive Web Cost Calculator](https://yuanweizhang94-crypto.github.io/seedance-2-5-cost-calculator/)
- [API Starter Kit (`ywave-seedance-api-starter`)](https://github.com/yuanweizhang94-crypto/ywave-seedance-api-starter)
- [Zero-Dependency Python Cost CLI (`seedance-cost-cli`)](https://github.com/yuanweizhang94-crypto/seedance-cost-cli)

## Flagship Guides & Live Platform (2027)

- [YWave Global Studio — Infinite Canvas, $5 Trial & 5-Chain USDT (TRC20/BEP20/Arbitrum/Polygon/Solana +5% Bonus)](https://studio.imzyw.com/)
- [English 2027 Guide: Stable, Fast Flat-Rate Seedance 2.6 Flash ($0.67/30s), 720P, 2.5 & HappyWan 45s](https://gpt.imzyw.com/guides/buy-seedance-2-6-kling-credits-5-dollar-trial-5-chain-usdt-2027.html)
- [Руководство 2027 (RU): Оплата Seedance 2.6 в USDT (5 сетей, TRC20 без комиссии) и пробный пакет $5](https://gpt.imzyw.com/guides/oplata-seedance-2-6-usdt-5-setey-probnyy-paket-5-dollarov-2027-ru.html)
- [Hosted 16-Tool Streamable HTTP MCP Endpoint & Docs](https://studio.imzyw.com/api)

## License

[MIT](./LICENSE)
