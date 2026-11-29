# TikTok Shop Products Intelligence MCP Server

[![smithery badge](https://smithery.ai/badge/tiktok-shop-products-mcp)](https://smithery.ai/server/tiktok-shop-products-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)

A Model Context Protocol (MCP) server that empowers AI assistants (**Claude Desktop**, **Cursor**, **Windsurf**, **Cline**) to search TikTok Shop products, track viral dropshipping winners, monitor bestseller sales velocity, and inspect live pricing data.

---

## ⚡ Quick Start

### 1. Claude Desktop Setup
Add the following to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "tiktok-shop-products": {
      "command": "npx",
      "args": ["-y", "tiktok-shop-products-mcp"]
    }
  }
}
```

### 2. Cursor IDE Setup
Navigate to **Cursor Settings** > **Features** > **MCP Servers** > **Add New MCP Server**:
- **Name**: `tiktok-shop-products`
- **Type**: `command`
- **Command**: `npx -y tiktok-shop-products-mcp`

---

## 🛠️ Available MCP Tools

| Tool | Description | Key Parameters |
|---|---|---|
| `search_tiktok_shop_products` | Search live TikTok Shop products by keyword, country, and sales volume. | `keyword`, `countryCode`, `minSold`, `maxProducts`, `sortBy` |
| `get_product_details` | Extract full product specs, pricing, seller credentials, and inventory status. | `urlOrId` |
| `find_trending_products` | Scan trending viral products scaling right now across TikTok Shop. | `category`, `limit` |

---

## 🚀 Cloud Scaling & Enterprise Usage

Need scheduled bulk scraping, automated alerts, or enterprise webhook exports?
Use the companion Apify Actor:
👉 **[TikTok Shop Products Scraper on Apify](https://apify.com/abzalp/tiktok-shop-products-scraper)**

---

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
