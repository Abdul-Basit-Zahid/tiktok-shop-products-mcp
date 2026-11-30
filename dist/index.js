#!/usr/bin/env node
import { serve } from './kit.js';
const tools = [
    {
        "name": "search_tiktok_shop_products",
        "description": "NOT AVAILABLE: returns an error and no data. TikTok's terms bar automated collection, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "keyword": {
                    "type": "string",
                    "description": "Search query or niche (e.g. \"sunset lamp\", \"beauty blender\", \"water bottle\")."
                },
                "countryCode": {
                    "type": "string",
                    "description": "Target market country code (e.g. \"US\", \"GB\", \"MY\", \"PH\"). Defaults to \"US\".",
                    "default": "US"
                },
                "minSold": {
                    "type": "number",
                    "description": "Filter products by minimum total units sold (e.g. 1000 for validated winners). Defaults to 0.",
                    "default": 0
                },
                "maxProducts": {
                    "type": "number",
                    "description": "Maximum number of products to return (1 to 50). Defaults to 20.",
                    "default": 20
                },
                "sortBy": {
                    "type": "string",
                    "enum": [
                        "sales",
                        "price_asc",
                        "price_desc",
                        "rating"
                    ],
                    "description": "Sort results by sales volume, price, or rating. Defaults to \"sales\".",
                    "default": "sales"
                }
            },
            "required": [
                "keyword"
            ]
        }
    },
    {
        "name": "get_product_details",
        "description": "NOT AVAILABLE: returns an error and no data. TikTok's terms bar automated collection, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "urlOrId": {
                    "type": "string",
                    "description": "TikTok Shop product URL (e.g. https://www.tiktok.com/view/product/172938...) or raw numeric product ID."
                }
            },
            "required": [
                "urlOrId"
            ]
        }
    },
    {
        "name": "find_trending_products",
        "description": "NOT AVAILABLE: returns an error and no data. TikTok's terms bar automated collection, and this project has no approved data source.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "category": {
                    "type": "string",
                    "description": "Product category (e.g. \"Beauty\", \"Home\", \"Fashion\", \"Electronics\", or \"ALL\"). Defaults to \"ALL\".",
                    "default": "ALL"
                },
                "limit": {
                    "type": "number",
                    "description": "Number of trending products to return (up to 30). Defaults to 15.",
                    "default": 15
                }
            }
        }
    }
];
// No permitted data source, so every call fails clearly. Never return example data.
async function handle(_tool, _args) {
    return { success: false, error: "TikTok Shop data is not available from this server. TikTok's terms bar automated collection, and this project has no approved data source. No data is returned." };
}
await serve('tiktok-shop-products-mcp', '2.0.0', tools, handle);
