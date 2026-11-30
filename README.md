# TikTok Shop Products Intelligence MCP Server

[![smithery badge](https://smithery.ai/badge/tiktok-shop-products-mcp)](https://smithery.ai/server/tiktok-shop-products-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP](https://img.shields.io/badge/MCP-1.6.0-green.svg)](https://modelcontextprotocol.io/)
[![Live Visitors](https://komarev.com/ghpvc/?username=Abdul-Basit-Zahid-tiktok-shop-products-mcp&label=Live+Visitors&color=0e75b6&style=flat)](https://github.com/Abdul-Basit-Zahid/tiktok-shop-products-mcp)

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


---

## 🌐 The Abdul-Basit Flagship MCP Fleet

Explore the full suite of high-performance Model Context Protocol (MCP) servers built for **Claude Desktop**, **Cursor IDE**, **Windsurf**, and **Cline**:

| Server | Category | Description | Run with NPX |
|---|---|---|---|
| [**meta-ad-library-mcp**](https://github.com/Abdul-Basit-Zahid/meta-ad-library-mcp) | Ad Intelligence | Spy on competitor Facebook & Instagram ads, extract winning hooks & creatives. | `npx -y meta-ad-library-mcp` |
| [**tiktok-shop-products-mcp**](https://github.com/Abdul-Basit-Zahid/tiktok-shop-products-mcp) | E-commerce & Dropshipping | Track viral TikTok Shop products, bestseller sales volume, and real-time pricing. | `npx -y tiktok-shop-products-mcp` |
| [**youtube-transcript-mcp**](https://github.com/Abdul-Basit-Zahid/youtube-transcript-mcp) | Content & AI Notes | Extract instant video transcripts, chapter markers, and timestamps for RAG pipelines. | `npx -y youtube-transcript-mcp` |
| [**google-ads-transparency-mcp**](https://github.com/Abdul-Basit-Zahid/google-ads-transparency-mcp) | Search Ad Intelligence | Inspect live Google Search, Display, and YouTube ads for any competitor domain. | `npx -y google-ads-transparency-mcp` |
| [**company-ats-jobs-mcp**](https://github.com/Abdul-Basit-Zahid/company-ats-jobs-mcp) | HR & Talent Sourcing | Scrape open job listings and salary ranges from Greenhouse, Lever, and Ashby. | `npx -y company-ats-jobs-mcp` |
| [**shopify-store-catalog-mcp**](https://github.com/Abdul-Basit-Zahid/shopify-store-catalog-mcp) | E-commerce Intelligence | Extract product catalogs, variant pricing, and new product drops from any Shopify store. | `npx -y shopify-store-catalog-mcp` |
| [**reddit-buyer-intent-mcp**](https://github.com/Abdul-Basit-Zahid/reddit-buyer-intent-mcp) | Lead Generation | Detect purchase intent, tool recommendations, and pain points across Reddit. | `npx -y reddit-buyer-intent-mcp` |
| [**website-contact-social-mcp**](https://github.com/Abdul-Basit-Zahid/website-contact-social-mcp) | B2B Lead Enrichment | Extract verified emails, telephone numbers, and social media handles from any domain. | `npx -y website-contact-social-mcp` |
| [**ebay-sold-listings-mcp**](https://github.com/Abdul-Basit-Zahid/ebay-sold-listings-mcp) | Price Intelligence | Analyze completed eBay sales, fair market valuation, and reselling liquidity. | `npx -y ebay-sold-listings-mcp` |
| [**website-tech-stack-detector-mcp**](https://github.com/Abdul-Basit-Zahid/website-tech-stack-detector-mcp) | Sales Intelligence | Identify CMS, frontend frameworks, e-commerce engines, and analytics widgets. | `npx -y website-tech-stack-detector-mcp` |

---


## 💎 Pro License & High-Frequency Agency Usage

Need unlimited queries, priority concurrency, and dedicated agency throughput?
- **Price:** $19.00 / month
- **Get Instant License Key:** [**Subscribe via Paddle Secure Checkout**](https://abzmnabi.com/checkout?price=pri_01m8n28whmppdsdy0j19gpcqqt)

To activate your Pro key in **Claude Desktop**, add `MCP_PRO_KEY` to your environment:

```json
{
  "mcpServers": {
    "tiktok-shop-products-mcp": {
      "command": "npx",
      "args": ["-y", "tiktok-shop-products-mcp"],
      "env": {
        "MCP_PRO_KEY": "your_paddle_license_key_here"
      }
    }
  }
}
```

## 📄 License
MIT © 2026 Abdul-Basit-Zahid
