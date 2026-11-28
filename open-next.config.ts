import { defineCloudflareConfig } from '@opennextjs/cloudflare';

/**
 * Cloudflare Workers 部署配置（OpenNext 适配器）。
 *
 * 本项目所有页面都是静态生成（○），只有 /api/* 按需渲染，没有 ISR / revalidate，
 * 因此这里用默认配置（不使用增量缓存），无需 R2 桶。
 * 以后若要用 Next 的 ISR、`revalidate` 或 `unstable_cache`，再按官方文档加：
 *   import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
 *   export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });
 * 并在 wrangler.jsonc 里绑定 NEXT_INC_CACHE_R2_BUCKET。
 */
export default defineCloudflareConfig();
