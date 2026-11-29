#!/usr/bin/env node
/**
 * TikTok Shop Products Intelligence MCP Server
 * Model Context Protocol (MCP) server for Claude Desktop and Cursor.
 * Allows AI models to search TikTok Shop products, track bestsellers, and discover viral dropshipping products.
 */
export interface TikTokProduct {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    discountPercentage?: number;
    currency: string;
    soldCount: number;
    rating: number;
    reviewCount: number;
    sellerName: string;
    productUrl: string;
    imageUrl: string;
    inStock: boolean;
    category?: string;
}
