/**
 * One-time migration bridge from Share Media (share-media) to TOTM (totm).
 *
 * This file only runs while the legacy module is active. The old package keeps
 * share-media.ShareRegion valid long enough for us to convert those embedded
 * documents to totm.ShareRegion before the old package is disabled.
 */

const LEGACY_ID = "share-media";
const MODULE_ID = "totm";
const MIGRATION_VERSION = "1";
const WORLD_MARKER = "legacyMigrationVersion";
const CLIENT_MARKER = "legacyClientMigrationVersion";
const REGION_TYPE_OLD = "share-media.ShareRegion";
const REGION_TYPE_NEW = "totm.ShareRegion";

const WORLD_SETTINGS = [
  "dataVersion",
  "mediaHistory",
  "mediaBrowserConfig",
  "inTransition",
  "outTransition",
  "replacePopout",
  "mediaSettings",
  "mediaSidebarSettings",
  "entitySharingSettings",
  "blacklistSettings"
];
const CLIENT_SETTINGS = [
  "mediaBrowserFavorites",
  "mediaBrowserState",
  "rememberMediaBrowserChanges"
];

const { ObjectField, ArrayField, StringField, TypedObjectField } = foundry.data.fields;
const { RegionBehaviorType } = foundry.data.regionBehaviors;
const { deepClone, mergeObject } = foundry.utils;

function isLegacyActive() {
  return Boolean(game.modules?.get?.(LEGACY_ID)?.active);
}

class TotmShareRegionBehaviorType extends RegionBehaviorType {
  static defineSchema() {
    return {};
  }
}

function registerMigrationSettings() {
  const world = CONST.SETTING_SCOPES.WORLD;
  const client = CONST.SETTING_SCOPES.CLIENT;

  game.settings.register(MODULE_ID, "dataVersion", {
    config: false,
    scope: world,
    type: new StringField({ gmOnly: true })
  });
  game.settings.register(MODULE_ID, "mediaHistory", {
    config: false,
    scope: world,
    type: new TypedObjectField(new ObjectField(), { initial: {}, gmOnly: true })
  });
  game.settings.register(MODULE_ID, "mediaBrowserConfig", {
    config: false,
    scope: world,
    type: new ObjectField({ initial: {}, gmOnly: true })
  });
  game.settings.register(MODULE_ID, "mediaBrowserFavorites", {
    config: false,
    scope: client,
    type: new ObjectField({ initial: {} })
  });
  game.settings.register(MODULE_ID, "mediaBrowserState", {
    config: false,
    scope: client,
    type: new ObjectField({ initial: {} })
  });
  game.settings.register(MODULE_ID, "rememberMediaBrowserChanges", {
    config: false,
    scope: client,
    type: Boolean,
    default: true
  });
  for (const key of ["inTransition", "outTransition"]) {
    game.settings.register(MODULE_ID, key, {
      config: false,
      scope: world,
      type: String,
      default: "none"
    });
  }
  game.settings.register(MODULE_ID, "replacePopout", {
    config: false,
    scope: world,
    type: Boolean,
    default: false
  });
  for (const key of ["mediaSettings", "mediaSidebarSettings", "entitySharingSettings"]) {
    game.settings.register(MODULE_ID, key, {
      config: false,
      scope: world,
      type: new ObjectField({ initial: {}, gmOnly: true })
    });
  }
  game.settings.register(MODULE_ID, "blacklistSettings", {
    config: false,
    scope: world,
    type: new ArrayField(new StringField(), { initial: [], gmOnly: true })
  });
  game.settings.register(MODULE_ID, WORLD_MARKER, {
    config: false,
    scope: world,
    type: String,
    default: ""
  });
  game.settings.register(MODULE_ID, CLIENT_MARKER, {
    config: false,
    scope: client,
    type: String,
    default: ""
  });
}

function readLegacySetting(key) {
  try {
    return game.settings.get(LEGACY_ID, key);
  } catch (_error) {
    return undefined;
  }
}

async function copySetting(key) {
  const value = readLegacySetting(key);
  if (value === undefined) return false;
  await game.settings.set(MODULE_ID, key, deepClone(value));
  return true;
}

async function migrateClientSettings() {
  if (game.settings.get(MODULE_ID, CLIENT_MARKER) === MIGRATION_VERSION) return 0;
  let copied = 0;
  for (const key of CLIENT_SETTINGS) {
    if (await copySetting(key)) copied++;
  }
  await game.settings.set(MODULE_ID, CLIENT_MARKER, MIGRATION_VERSION);
  return copied;
}

function getLegacyFlags(document) {
  return document?._source?.flags?.[LEGACY_ID] ?? null;
}

async function migrateDocumentFlags(document) {
  const legacy = getLegacyFlags(document);
  if (!legacy || typeof legacy !== "object" || !Object.keys(legacy).length) return false;
  const current = document?._source?.flags?.[MODULE_ID] ?? {};
  const merged = mergeObject(deepClone(legacy), deepClone(current), { inplace: false, overwrite: true });
  await document.update({ [`flags.${MODULE_ID}`]: merged }, { render: false });
  return true;
}

async function migrateRegionBehaviorType(document) {
  if (document?.documentName !== "RegionBehavior" || document.type !== REGION_TYPE_OLD) return false;
  await document.update({ type: REGION_TYPE_NEW }, { render: false });
  if (document.type !== REGION_TYPE_NEW) {
    throw new Error(`RegionBehavior ${document.uuid} did not change type to ${REGION_TYPE_NEW}.`);
  }
  return true;
}

function worldRootDocuments() {
  const collections = [game.actors, game.items, game.journal, game.messages, game.scenes].filter(Boolean);
  return collections.flatMap((collection) => Array.from(collection));
}

async function migrateDocuments() {
  let flagCount = 0;
  let behaviorCount = 0;
  const failures = [];

  for (const root of worldRootDocuments()) {
    const documents = [root];
    try {
      for (const yielded of root.traverseEmbeddedDocuments?.() ?? []) {
        const document = Array.isArray(yielded) ? yielded[1] : yielded;
        if (document) documents.push(document);
      }
    } catch (error) {
      failures.push({ uuid: root.uuid, stage: "traverse", error });
    }

    for (const document of documents) {
      try {
        if (await migrateDocumentFlags(document)) flagCount++;
        if (await migrateRegionBehaviorType(document)) behaviorCount++;
      } catch (error) {
        failures.push({ uuid: document?.uuid ?? "unknown", stage: "update", error });
      }
    }
  }

  return { flagCount, behaviorCount, failures };
}

async function migrateWorld() {
  if (!game.user.isGM) return null;
  if (game.settings.get(MODULE_ID, WORLD_MARKER) === MIGRATION_VERSION) {
    return { alreadyComplete: true, settingsCount: 0, flagCount: 0, behaviorCount: 0, failures: [] };
  }

  let settingsCount = 0;
  for (const key of WORLD_SETTINGS) {
    if (await copySetting(key)) settingsCount++;
  }

  const documentResult = await migrateDocuments();
  if (!documentResult.failures.length) {
    await game.settings.set(MODULE_ID, WORLD_MARKER, MIGRATION_VERSION);
  }
  return { settingsCount, ...documentResult, alreadyComplete: false };
}

Hooks.once("init", () => {
  if (!isLegacyActive()) return;
  registerMigrationSettings();
  CONFIG.RegionBehavior.dataModels[REGION_TYPE_NEW] = TotmShareRegionBehaviorType;
  CONFIG.RegionBehavior.typeIcons[REGION_TYPE_NEW] = "far fa-images";
});

Hooks.once("ready", async () => {
  if (!isLegacyActive()) return;
  try {
    await migrateClientSettings();
    const result = await migrateWorld();
    if (!game.user.isGM || !result) return;

    if (result.failures.length) {
      console.error("TOTM | Legacy migration failed for some documents.", result.failures);
      ui.notifications.error(
        `TOTM migration is incomplete (${result.failures.length} document error${result.failures.length === 1 ? "" : "s"}). Keep Share Media enabled and check the console before disabling it.`,
        { permanent: true }
      );
      return;
    }

    const detail = result.alreadyComplete
      ? "The Share Media → TOTM migration has already completed."
      : `Migrated ${result.settingsCount} world settings, ${result.flagCount} flagged documents and ${result.behaviorCount} Share Region behaviors.`;
    console.info(`TOTM | ${detail}`);
    ui.notifications.info(
      `${detail} Disable Share Media, keep TOTM enabled, then reload Foundry to start TOTM.`,
      { permanent: true }
    );
  } catch (error) {
    console.error("TOTM | Legacy migration failed.", error);
    if (game.user.isGM) {
      ui.notifications.error(
        "TOTM migration failed. Keep Share Media enabled and check the browser console; do not disable the old module yet.",
        { permanent: true }
      );
    }
  }
});
