# ywave-ai-video-mcp — Seedance 2.6 ($0.02/s) & Meta Muse Video 2 (30s Native Audio) MCP Server

[![MCP Server](https://img.shields.io/badge/MCP-stdio%20%7C%20Zero%20Deps-blue)](https://modelcontextprotocol.io)
[![Glama MCP Server](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)
[![Node >= 18](https://img.shields.io/badge/Node-%3E%3D18.0-brightgreen)](https://nodejs.org)
[![Seedance 2.6](https://img.shields.io/badge/Seedance%202.6-%240.02%2Fs%20(Save%2085%25%2B)-orange)](https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)
[![Meta Muse Video 2](https://img.shields.io/badge/Meta%20Muse%20Video%202-30s%20Audio%20~%240.37-10b981)](https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> ### 🚀 Instant Web Studio, Global API Key & Escrow Store (2026-12-26 Live)
> - 🌍 **Global Web Studio (No +86 Phone · 40+ Models)**: <https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
> - 🔑 **Global API Key & Per-Second Benchmark ($15 USDT / $8.99 Z2U Escrow)**: <https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
> - 🛡️ **Z2U Buyer-Protected Escrow Store (`ywshop`, 100% Positive · 6 Visual Categories: Seedance 2.6 / PixVerse / Midjourney / Higgsfield / Leonardo / Runway)**: <https://www.z2u.com/shop/ywshop>
> - 🇨🇳 **中文视频工作台与实时算账总表（¥10 起充免月卡）**: <https://ai.gptyw.pro/video.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>

Zero-dependency **Model Context Protocol (MCP)** server for AI coding assistants (Cursor, Claude Desktop, Windsurf, Cline) to compare live AI video generation API pricing — **Seedance 2.6 from $0.02/s (Save 85%–91% vs fal.ai / WaveSpeed / BytePlus)**, **Meta Muse Video 2 (720P 4–30s Native Synced Audio — ¥1.90 / ~$0.37 flat, Save 85%–89% vs $2.40 official)**, **PixVerse V7 (60s)**, **HappyWan (45s)** & **Kling 4.5** — estimate multi-episode short-drama budgets, inspect live model status, and generate runnable integration snippets for **`https://studio.imzyw.com/api/open/v1`** (Global White-Label Gateway) and **`https://yw.ljvideo.cn`** (China Direct).

> **中文简介**：零 npm 依赖的 Node.js ESM MCP 服务，让 Cursor、Claude Desktop、Windsurf、Cline 等 AI 编程工具直接调用：**Seedance 2.6（Flash ¥0.10–¥0.12/s · 经济版超级特惠 ¥5.00/30s）/ Meta Muse Video 2（720P 4–30s 原生同步有声一口价 ¥1.90/次）/ HappyWan（45s）/ PixVerse V7（60s）/ Kling 4.5 / 香蕉 3 (Banana 3) / LJ image2.6（¥0.04/张）** 实时比价与云厂商基准对比、AI 短剧全流程预算测算、实时模型状态查询（`https://yw.ljvideo.cn/api/model-catalog` + 离线快照兜底）及可运行 API 代码生成。
>
> - **海外免 +86 手机号 / 免 ICP 执照**：英文白标工作台与 REST 网关 [`https://studio.imzyw.com`](https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)（支持 $15 USDT 直充或 $8.99 起 Z2U 平台担保购卡）
> - **国内个人免营业执照、免月卡、免邀请码**：微信 / 支付宝 **¥10 起充**（¥1 = 1 积分永久不过期，失败任务 100% 自动退积分）

---

## Glama MCP Server Listing

View and inspect this server on Glama: **[ywave-ai-video-mcp on Glama](https://glama.ai/mcp/servers/yuanweizhang94-crypto/ywave-ai-video-mcp)**.

On the Glama listing page, you can:
- browse the server's 4 tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## Why Use This MCP Server?

- **Zero dependencies, instant startup**: Pure Node.js 18+ ESM. No `npm install` bloat, no build step, no API key required for pricing/budget/snippet tools.
- **Exact integer micro-yuan math**: All prices use integer micro-yuan (`1 CNY = 1,000,000 micro-yuan`) to eliminate floating-point rounding bugs in break-even checks and multi-episode budget rollups.
- **Dual stdio framing**: Automatically detects and mirrors both **newline-delimited JSON** (MCP 2024-11-05 / 2025-03-26+) and **Content-Length header framing** (legacy/LSP stdio clients).
- **Live catalog + 2026-12-26 offline snapshot**: `list_ywave_models` queries live `ACTIVE` / `MAINTENANCE` status in real time, falling back cleanly to the verified 2026-12-26 snapshot when offline.

---

## Quick Setup (Cursor / Claude Desktop / Windsurf / Cline)

Requires **Node.js 18+**. Run directly from GitHub with zero installation via `npx`:

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "npx",
      "args": ["-y", "github:yuanweizhang94-crypto/ywave-ai-video-mcp"]
    }
  }
}
```

Or run a local clone:

```bash
git clone https://github.com/yuanweizhang94-crypto/ywave-ai-video-mcp.git
node /absolute/path/to/ywave-ai-video-mcp/src/server.mjs
```

### Need an API Key to Run the Generated Snippets?

- 🌍 **Global Web Studio (No +86 Phone · 40+ Models)**: <https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
- 🔑 **Global API Key & Per-Second Benchmark ($15 USDT / $8.99 Z2U Escrow)**: <https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
- 🛡️ **Z2U Buyer-Protected Escrow Store (`ywshop`, 100% Positive)**: <https://www.z2u.com/shop/ywshop> *(Available across 6 Z2U categories: Seedance 2.6, PixVerse, Midjourney, Higgsfield, Leonardo, Runway)*
- 🇨🇳 **中文视频工作台与实时算账总表（¥10 起充免月卡）**: <https://ai.gptyw.pro/video.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>

### Client Config Paths

| Client | Config File |
| :--- | :--- |
| **Cursor** | `~/.cursor/mcp.json` (or `.cursor/mcp.json` in workspace) |
| **Claude Desktop (macOS)** | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| **Claude Desktop (Windows)** | `%APPDATA%\Claude\claude_desktop_config.json` |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json` |
| **Cline (VS Code)** | Cline MCP Settings JSON (`mcpServers` block) |

> Note: This MCP server never needs or stores your `YWAVE_API_KEY`. Generated code snippets read `YWAVE_API_KEY` from your runtime environment.

---

## Available MCP Tools (4 Tools)

| Tool | Purpose | Key Inputs |
| :--- | :--- | :--- |
| `compare_ai_video_pricing` | Rank eligible YWave models (per-second vs per-run) for a clip duration & resolution, show break-even routing tips, and compare against fal.ai, BytePlus, Meta official, Volcengine & Alibaba Cloud Bailian benchmarks. | `duration_seconds`, `resolution` (`480P`/`720P`/`1080P`), `family` (`all`/`seedance-2.6`/`muse-video-2`/`happywan`/`pixverse-v7`/`kling-4.5`), `include_reference_video`, `include_maintenance` |
| `estimate_short_drama_budget` | Calculate total CNY & approx USD budget for a multi-episode short drama or ad batch, auto-splitting shots exceeding a model's max duration, adding keyframe images & retake multiplier, and suggesting a top-up tier. | `episode_count`, `episode_duration_seconds`, `shots_per_episode`, `keyframes_per_shot`, `retake_factor`, `resolution`, `family`, `prefer_flash`, `image_model`, `image_resolution`, `include_reference_video` |
| `list_ywave_models` | Fetch YWave's live public catalog (`https://yw.ljvideo.cn/api/model-catalog`) with live `ACTIVE`/`MAINTENANCE` status and clean offline fallback to the 2026-12-26 snapshot. Never exposes signed URLs. | `category` (`ALL`/`VIDEO`/`IMAGE`), `query`, `active_only`, `include_full_catalog`, `offline_only` |
| `generate_api_snippet` | Output runnable `python`, `node`, or `curl` snippets for the Global English White-Label Gateway (`https://studio.imzyw.com/api/open/v1`) or China Direct protocols (`/api/open/v1`, `/api/compat/v1`, `/api/compat/v3`) with `Idempotency-Key`. | `language`, `protocol`, `region` (`global`/`china`), `model_id`, `duration_seconds`, `resolution`, `aspect_ratio`, `prompt` |

### Example Prompts to Try in Cursor / Claude

- *"Compare YWave pricing for a 30-second 720P clip across Seedance 2.6 and Meta Muse Video 2."*
- *"Estimate the budget for a 20-episode short drama, 60s per episode, 4 shots per episode, 1 keyframe per shot, 1.5x retake rate using 720P Seedance 2.6 Flash + LJ image2.6 1K."*
- *"List all currently ACTIVE YWave video models that accept reference video."*
- *"Generate a Node.js global snippet calling `https://studio.imzyw.com/api/open/v1` for `model-394873088030400010` (Meta Muse Video 2)."*

---

## Verified Public Retail Pricing Snapshot (2026-12-26, `1 Credit = ¥1.00 CNY ≈ $0.195 USD`)

### Video Generation Models

| Model | Exact Live Model ID | Duration | Live Credit / CNY Rate | Global Approx. USD & Overseas Benchmark |
| :--- | :--- | :--- | :--- | :--- |
| **Seedance 2.6 Flash Per-Second** | `model-392400771926196214` | 4–30s | **720P `0.12 cr/s` (¥0.12/s)** · **480P `0.10 cr/s`** (ref video same price) | **`$0.019–$0.023/s`** vs fal.ai & WaveSpeed `$0.16–$0.20/s` (**Save ~88%**; vs Volcengine ¥1.51/s **Save ~92%**). Best Flash route <25s (720P). |
| **Seedance 2.6 Flash Per-Run** | `model-392334768842175204` | 4–30s | **720P `3.00 cr/run` (¥3.00)** · **480P `1.90 cr/run`** (no ref video) | **`~$0.58 / 30s clip`** — beats/ties Flash per-second at **>=25s (720P)** / **>=19s (480P)**. |
| **Seedance 2.6 Full Saver Per-Run** | `model-1797839494588339` | 5–30s | **720P `5.00 cr/run` (¥5.00)** (30 ref imgs + 10 ref vids + 10 ref audios) | **`~$0.032/s` @ 30s (`~$0.98/clip`)** vs BytePlus / WaveSpeed / fal.ai `$0.25–$0.50/s` (**Save 87%–91%**). Beats Flagship per-second at **>=16s**. |
| **Seedance 2.6 Flagship Per-Second** | `model-392314331259042377` | 10–30s | **720P `0.33 cr/s` (¥0.33/s)** (30 ref imgs + 10 ref vids + 10 ref audios) | **`~$0.064/s`** (`ACTIVE`). Optimal Flagship route for **10–15s** multi-ref clips. |
| **Seedance 2.6 Standard Per-Run** | `model-392326527665961837` | 10–30s | **720P `8.20 cr/run` (¥8.20)** (no ref video) | Standard flat-rate backup queue; Full Saver (`5.00 cr`) is cheaper for all 5–30s clips. |
| **Meta Muse Video 2 (Native Audio)** | `model-394873088030400010` | 4–30s | **720P `1.90 cr/run` flat (¥1.90)** (native synced Foley audio + 10 ref imgs) | **`~$0.37 per 30s clip (`$0.012/s`)`** vs `$2.40/30s` Official (**Save 85%–89%**). |
| **HappyWan Special Per-Second** | `model-388373234946412546` | 10–45s | **480P `0.12/s` · 720P `0.18/s` · 1080P `0.30/s`** (ref video same) | **`$0.023–$0.058/s`** vs Runway `$0.12/s` (**Save ~70%**) & Bailian (**Save 60%–75%**). |
| **HappyWan Per-Run** | `model-391156574416556714` | 5–45s | **480P `4.025 cr/run` · 720P `7.475 cr/run`** (no ref video) | Beats HappyWan Special per-second at **>=34s (480P)** / **>=42s (720P)**. |
| **PixVerse V7 Special** | `model-1797423901545409` | 10–60s | **480P `0.115/s` · 720P `0.207/s` · 1080P `0.345/s`** | **`$0.040/s` (720P) · `$0.067/s` (1080P)** — up to **60s** continuous single shot (**Save 53%–62%**). |
| **Kling 4.5** | `model-390902319505469232` | 10–45s | **480P draft `0.184/s` · 1080P `0.6325/s`** | First/last frame control. Iterate in 480P draft → render final in 1080P. |

### Image & Keyframe Models

| Model | Exact Live Model ID | Live Credit / CNY Rate | Global Approx. USD | Status (2026-12-26) |
| :--- | :--- | :--- | :--- | :--- |
| **Banana 3 (`香蕉 3`)** | `model-1796815661017002` | **1K `0.345` · 2K `0.46` · 4K `0.69`** (up to 9 ref images) | **`$0.067 – $0.13 / img`** | `ACTIVE` |
| **LJ image2.6 (per image)** | `model-1793885493943591` | **1K `0.04` · 2K `0.06` · 4K `0.10`** | **`$0.008 – $0.02 / img`** | `ACTIVE` |
| **Magic MJ (4-image grid)** | `model-389365808612900864` | **1K `0.575/run` · 2K `0.92/run`** | **`~$0.11 / 4 imgs`** | Verify live (`model-1798050716057105` active) |

---

## Endpoints & Billing Terms

| Region & Gateway | Base URL | Auth Header | Supported Routes |
| :--- | :--- | :--- | :--- |
| **Global English White-Label Gateway** (Overseas / Vercel / Cloudflare / n8n Cloud) | `https://studio.imzyw.com/api/open/v1` | `X-API-Key: $YWAVE_API_KEY` *(or `Authorization: Bearer`)* | Unified `/models`, `/videos/generations`, `/images/generations`, `/runs/{id}` |
| **China Direct — Native Open API** | `https://yw.ljvideo.cn/api/open/v1` | `X-API-Key: $YWAVE_API_KEY` | Native REST + quote + polling |
| **China Direct — New API / One-API** | `https://yw.ljvideo.cn/api/compat/v1` | `Authorization: Bearer $YWAVE_API_KEY` | OpenAI / One-API / Dify compat |
| **China Direct — Volcengine Ark** | `https://yw.ljvideo.cn/api/compat/v3` | `Authorization: Bearer $YWAVE_API_KEY` | ByteDance Ark SDK drop-in |

- **No +86 phone number, no business license, no monthly subscription**: Global prepaid packs from **$15 USDT** ([ai.gptyw.pro/video-api.html](https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp)) or **$8.99+ Card / Apple Pay / Google Pay** under buyer escrow on **[Z2U `ywshop`](https://www.z2u.com/shop/ywshop)**; China direct top-up from **¥10** via WeChat Pay / Alipay.
- **Credits never expire** · **100% auto-refund on failed jobs**
- Always pass an `Idempotency-Key` header on generation requests and persist outputs within **24 hours** of completion.

---

## 中文配置与使用说明

### 1. 快速接入（免安装）

将以下配置加入 Cursor（`~/.cursor/mcp.json`）、Claude Desktop、Windsurf 或 Cline 的 MCP 配置中：

```json
{
  "mcpServers": {
    "ywave-ai-video": {
      "command": "npx",
      "args": ["-y", "github:yuanweizhang94-crypto/ywave-ai-video-mcp"]
    }
  }
}
```

### 2. 四个核心工具

- **`compare_ai_video_pricing`**：输入时长、分辨率和模型家族，自动对比按秒与按次最省钱路由（如 **Meta Muse Video 2** 4–30s 原生有声一口价 **¥1.90/次**、**Seedance 2.6 Flash** 720P 25–30 秒走按次 **¥3.00** 更省、**Seedance 2.6 经济版超级特惠** ≥16 秒 **¥5.00/次** 比满血按秒 ¥0.33/s 最高省 49%），并同步展示海外与官方云厂商基准折扣。
- **`estimate_short_drama_budget`**：按集数、单集时长、每集镜头数、关键帧数量与重抽系数估算 AI 短剧/广告片总预算，自动拆分超长镜头并给出 10 元档位建议充值额。
- **`list_ywave_models`**：实时拉取 `https://yw.ljvideo.cn/api/model-catalog` 返回线上真实状态（`ACTIVE` / `MAINTENANCE`），断网或超时自动切换至 2026-12-26 核验快照兜底。
- **`generate_api_snippet`**：生成 Python / Node.js / cURL 代码，海外默认输出英文白标网关 `https://studio.imzyw.com/api/open/v1`，国内支持 `/api/open/v1`、`/api/compat/v1`、`/api/compat/v3` 三协议，内置 `Idempotency-Key` 防重复扣费。

### 3. 本地测试

```bash
npm test
```

---

## Links

- 🌍 Global Web Studio: <https://studio.imzyw.com/?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
- 🔑 Global API Key & Benchmark ($15 USDT / $8.99 Escrow): <https://ai.gptyw.pro/video-api.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
- 🛡️ Z2U Buyer-Protected Escrow Store (`ywshop`): <https://www.z2u.com/shop/ywshop>
- 🇨🇳 中文视频商城与实时算账总表: <https://ai.gptyw.pro/video.html?utm_source=github&utm_medium=readme&utm_campaign=ywave-ai-video-mcp>
- Seedance API Starter Kit: [yuanweizhang94-crypto/ywave-seedance-api-starter](https://github.com/yuanweizhang94-crypto/ywave-seedance-api-starter)
- Interactive Cost Calculator: [Seedance 2.6 & Meta Muse Video 2 Cost Calculator](https://yuanweizhang94-crypto.github.io/seedance-2-5-cost-calculator/)

## License

[MIT](./LICENSE)
