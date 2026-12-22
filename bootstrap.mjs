/**
 * TOTM bootstrap.
 *
 * All three modules are parsed up front, but their Foundry lifecycle hooks are
 * mutually exclusive: if legacy Share Media is enabled, only the migration
 * bridge activates. After Share Media is disabled, the normal TOTM runtime and
 * shared-image interaction layer activate instead.
 */

await import("./share-media.mjs");
await import("./scripts/image-interactions.mjs");
await import("./scripts/actor-portrait-actions.mjs");
await import("./scripts/legacy-migration.mjs");
