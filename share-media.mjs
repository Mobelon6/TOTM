import { PortraitLayer, getPresentationSettings } from "./scripts/portrait-mode.mjs";
import { PopoutPresentationController } from "./scripts/popout-presentation.mjs";
var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// scripts/common/const.mjs
var exports_const = {};
__export(exports_const, {
  MODULE_SETTINGS: () => MODULE_SETTINGS,
  MEDIA_VALIDATORS: () => MEDIA_VALIDATORS,
  MEDIA_TYPES: () => MEDIA_TYPES,
  MEDIA_SETTINGS_VALIDATORS: () => MEDIA_SETTINGS_VALIDATORS,
  MEDIA_SETTINGS: () => MEDIA_SETTINGS,
  MEDIA_HOOKS: () => MEDIA_HOOKS,
  MEDIA_HISTORY_SETTINGS: () => MEDIA_HISTORY_SETTINGS,
  MEDIA_ACTIONS: () => MEDIA_ACTIONS,
  LAYERS_OPTIONS: () => LAYERS_OPTIONS,
  LAYERS_MODES: () => LAYERS_MODES,
  ICONS: () => ICONS,
  ENTITY_SETTINGS: () => ENTITY_SETTINGS
});
var LAYERS_MODES = {
  popout: "popout",
  fullscreen: "fullscreen",
  chat: "chat",
  scene: "scene"
};
var LAYERS_OPTIONS = {
  usersAll: {
    name: "users",
    value: "all"
  },
  usersSelection: {
    name: "users",
    value: "selection"
  },
  displayFit: {
    name: "display",
    value: "fit"
  },
  displayFill: {
    name: "display",
    value: "fill"
  }
};
var MEDIA_TYPES = {
  img: "img",
  video: "video"
};
var MODULE_SETTINGS = {
  dataVersion: "dataVersion",
  mediaHistory: "mediaHistory",
  mediaBrowserConfig: "mediaBrowserConfig",
  mediaBrowserFavorites: "mediaBrowserFavorites",
  mediaBrowserState: "mediaBrowserState",
  rememberMediaBrowserChanges: "rememberMediaBrowserChanges",
  inTransition: "inTransition",
  outTransition: "outTransition",
  replacePopout: "replacePopout",
  mediaSettings: "mediaSettings",
  mediaSidebarSettings: "mediaSidebarSettings",
  entitySharingSettings: "entitySharingSettings",
  blacklistSettings: "blacklistSettings"
};
var MEDIA_SETTINGS = {
  [LAYERS_MODES.popout]: {
    darkness: Boolean(true)
  },
  [LAYERS_MODES.fullscreen]: {
    immersive: Boolean(false),
    controls: Boolean(true),
    darkness: Boolean(true)
  },
  [MEDIA_TYPES.video]: {
    loop: Boolean(false),
    mute: Boolean(false)
  }
};
var MEDIA_HISTORY_SETTINGS = {
  enabled: Boolean(true),
  gmOnly: Boolean(false),
  layers: {
    [LAYERS_MODES.popout]: Boolean(true),
    [LAYERS_MODES.fullscreen]: Boolean(true),
    [LAYERS_MODES.chat]: Boolean(true),
    [LAYERS_MODES.scene]: Boolean(true)
  }
};
var ENTITY_SETTINGS = {
  actors: {
    sheetHeader: Boolean(true),
    sheetMenu: Boolean(true),
    hud: Boolean(true),
    caption: Boolean(true)
  },
  items: { sheetHeader: Boolean(true), sheetMenu: Boolean(true), caption: Boolean(true) },
  tiles: { hud: Boolean(true) }
};
var MEDIA_HOOKS = [
  { on: "renderMediaBrowser", htmlContext: [".media-list"] },
  { on: "renderJournalEntrySheet", htmlContext: [".journal-entry-page:not(form)"] },
  { on: "renderActorSheetV2", htmlContext: [".editor-content:not(.ProseMirror)"] },
  { on: "renderItemSheetV2", htmlContext: [".editor-content:not(.ProseMirror)"] },
  { on: "renderJournalSheet", htmlContext: [".journal-entry-page:not(form)"] },
  { on: "renderActorSheet", htmlContext: [".editor-content:not(.ProseMirror)"] },
  { on: "renderItemSheet", htmlContext: [".editor-content:not(.ProseMirror)"] },
  { on: "renderItemSheet5e", htmlContext: [".editor-content:not(.ProseMirror)"] },
  {
    on: "renderEnhancedJournal",
    htmlContext: [
      ".journal-entry-page:not(.ProseMirror)",
      ".editor-parent:not(.editing)",
      ".list-container .sheet-body"
    ]
  },
  {
    on: "renderCampaignCodexBaseSheet",
    htmlContext: [".editor-content:not(.ProseMirror)", ".sheet-image"]
  }
];
var MEDIA_VALIDATORS = {
  [MEDIA_TYPES.img]: (element) => element.complete && element.naturalWidth !== 0,
  [MEDIA_TYPES.video]: (element) => element.readyState >= 2
};
var MEDIA_ACTIONS = {
  [LAYERS_MODES.popout]: [
    {
      mode: LAYERS_MODES.popout,
      optionName: LAYERS_OPTIONS.usersAll.name,
      optionValue: LAYERS_OPTIONS.usersAll.value,
      i18nKey: "popoutAll"
    },
    {
      mode: LAYERS_MODES.popout,
      optionName: LAYERS_OPTIONS.usersSelection.name,
      optionValue: LAYERS_OPTIONS.usersSelection.value,
      i18nKey: "popoutSelection"
    }
  ],
  [LAYERS_MODES.fullscreen]: [
    {
      mode: LAYERS_MODES.fullscreen,
      optionName: LAYERS_OPTIONS.usersAll.name,
      optionValue: LAYERS_OPTIONS.usersAll.value,
      i18nKey: "fullscreenAll"
    },
    {
      mode: LAYERS_MODES.fullscreen,
      optionName: LAYERS_OPTIONS.usersSelection.name,
      optionValue: LAYERS_OPTIONS.usersSelection.value,
      i18nKey: "fullscreenSelection"
    }
  ],
  [LAYERS_MODES.chat]: [
    {
      mode: LAYERS_MODES.chat,
      optionName: LAYERS_OPTIONS.usersAll.name,
      optionValue: LAYERS_OPTIONS.usersAll.value,
      i18nKey: "chatAll"
    },
    {
      mode: LAYERS_MODES.chat,
      optionName: LAYERS_OPTIONS.usersSelection.name,
      optionValue: LAYERS_OPTIONS.usersSelection.value,
      i18nKey: "chatSelection"
    }
  ],
  [LAYERS_MODES.scene]: [
    {
      mode: LAYERS_MODES.scene,
      optionName: LAYERS_OPTIONS.displayFit.name,
      optionValue: LAYERS_OPTIONS.displayFit.value,
      i18nKey: "sceneFit"
    },
    {
      mode: LAYERS_MODES.scene,
      optionName: LAYERS_OPTIONS.displayFill.name,
      optionValue: LAYERS_OPTIONS.displayFill.value,
      i18nKey: "sceneFill"
    }
  ]
};
var MEDIA_SETTINGS_VALIDATORS = {
  [LAYERS_MODES.popout]: (_element) => true,
  [LAYERS_MODES.fullscreen]: (_element) => true,
  [MEDIA_TYPES.video]: (element) => game.modules.shareMedia.utils.isVideo(element)
};
var ICONS = {
  validate: "fa-check",
  cancel: "fa-ban",
  settings: "fa-ellipsis",
  popoutAll: "fa-window-flip",
  popoutSelection: "fa-screen-users",
  fullscreenAll: "fa-display",
  fullscreenSelection: "fa-screen-users",
  chatAll: "fa-user",
  chatSelection: "fa-screen-users",
  sceneFit: "fa-game-board",
  sceneFill: "fa-frame",
  darkness: "fa-moon",
  immersive: "fa-film",
  controls: "fa-computer-mouse",
  loop: "fa-repeat",
  mute: "fa-volume-xmark",
  dismiss: "fa-xmark",
  minimize: "fa-window-minimize",
  maximize: "fa-window-maximize",
  sidebar: "fa-rectangle-history",
  select: "fa-expand",
  clear: "fa-trash",
  sort: "fa-arrow-down-arrow-up",
  play: "fa-circle-play",
  loading: "fa-circle-notch fa-spin",
  jumpToBottom: "fa-arrow-down",
  usersInfo: "fa-user",
  noUsers: "fa-user-slash",
  shareAgain: "fa-share",
  shareLink: "fa-link",
  mediaLayer: "fa-masks-theater",
  mediaBrowser: "fa-sidebar",
  folderClosed: "fa-folder",
  folderOpen: "fa-folder-open",
  folderCreate: "fa-folder-plus",
  collapseOn: "fa-caret-right",
  collapseOff: "fa-caret-left",
  folderUpload: "fa-upload fa-fw",
  folderBack: "fa-turn-left-up",
  convertFile: "fa-file-export",
  favorites: "fa-bookmark",
  addFavorites: "fa-plus",
  title: "fa-input-text",
  layout: "fa-table-layout"
};
// scripts/common/utils.mjs
var exports_utils = {};
__export(exports_utils, {
  registerHandlebarsPartials: () => registerHandlebarsPartials,
  nextAnimationFrames: () => nextAnimationFrames,
  isVideo: () => isVideo,
  getMediaSource: () => getMediaSource,
  getMediaSettings: () => getMediaSettings,
  getAvailableAreas: () => getAvailableAreas,
  escapeSource: () => escapeSource,
  applySettingsToMediaOptions: () => applySettingsToMediaOptions
});
var registerHandlebarsPartials = () => {
  foundry.applications.handlebars.loadTemplates({
    "share-media.media": "modules/totm/templates/partials/media.hbs"
  });
};
var nextAnimationFrames = async (count = 1) => {
  const promises = Array.from({ length: count }, () => new Promise((resolve) => requestAnimationFrame(resolve)));
  await Promise.all(promises);
};
var getMediaSource = (element) => {
  if (!["IMG", "VIDEO"].includes(element?.tagName))
    return null;
  return element.getAttribute("src") || element.querySelector("source[src]")?.getAttribute("src") || null;
};
var escapeSource = (url) => {
  const urlObj = new URL(url, "http://relative.url");
  return encodeURIComponent(urlObj.pathname + urlObj.search + urlObj.hash).replace(/\./g, "-");
};
var isVideo = (source) => {
  return foundry.helpers.media.VideoHelper.hasVideoExtension(source);
};
var applySettingsToMediaOptions = (mode, options, settings) => {
  if (Object.keys(settings).length === 0)
    return;
  options.mode = mode;
  const propMap = new Map(Object.entries(options.settings).flatMap(([section, settings2]) => Object.keys(settings2).map((prop) => [prop, section])));
  for (const [prop, value] of Object.entries(settings)) {
    const otherModes = Object.keys(CONFIG.shareMedia.CONST.LAYERS_MODES).filter((m) => m !== mode);
    const existsInOtherMode = otherModes.some((m) => (prop in (options.settings[m] || {})));
    const section = prop in (options.settings[mode] || {}) ? mode : !existsInOtherMode ? propMap.get(prop) : null;
    if (section && options.settings[section]) {
      options.settings[section][prop] = value;
      continue;
    }
    options[prop] = value;
  }
};
var getMediaSettings = (src, mode, settings) => {
  return Object.entries(settings).reduce((acc, [key, value]) => {
    if (key === mode)
      Object.assign(acc, value);
    else if (!Object.values(CONFIG.shareMedia.CONST.LAYERS_MODES).includes(key)) {
      const validator = CONFIG.shareMedia.CONST.MEDIA_SETTINGS_VALIDATORS[key];
      if (validator && validator(src)) {
        Object.assign(acc, value);
      }
    }
    return acc;
  }, {});
};
var getAvailableAreas = () => {
  if (!game.canvas)
    return [];
  const regions = game.canvas.regions.placeables.filter((region) => region.document.shapes.length > 0 && region.document.behaviors.some((behavior) => behavior.type === CONFIG.shareMedia.canvas.ShareRegionBehaviorType.type && !behavior.disabled)).map((region) => region.document);
  const tiles = game.canvas.tiles.placeables.filter((tile) => tile.document.getFlag("totm", game.canvas["shm-media-layer"].constructor.MEDIA_TILE_ENABLED)).map((tile) => tile.document);
  return [...regions, ...tiles];
};
// scripts/settings/settings-cache.mjs
class SettingsCache {
  static #cache = new Map;
  static get(key) {
    if (!this.#cache.has(key)) {
      this.#cache.set(key, game.settings.get("totm", key));
    }
    return structuredClone(this.#cache.get(key));
  }
  static async set(key, value) {
    await game.settings.set("totm", key, value);
    this.#cache.set(key, value);
  }
}
// scripts/settings/apps/media-settings.mjs
var { HandlebarsApplicationMixin, ApplicationV2 } = foundry.applications.api;
var { reloadConfirm } = foundry.applications.settings.SettingsConfig;
var { expandObject } = foundry.utils;

class MediaSettings extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "shm-media-settings",
    tag: "form",
    window: {
      get title() {
        return `share-media.settings.${CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings}.label`;
      },
      contentClasses: ["standard-form"]
    },
    position: {
      width: 500,
      height: 600
    },
    form: {
      handler: MediaSettings.#onSubmit,
      closeOnSubmit: true
    }
  };
  static PARTS = {
    form: {
      template: "modules/totm/templates/settings/media-settings.hbs",
      root: true
    }
  };
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      description: `${CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings}.description`,
      mediaSettings: game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings)
    };
  }
  static async#onSubmit(_event, _form, formData) {
    const mediaSettings = expandObject(formData.object);
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings, mediaSettings);
    await reloadConfirm({ world: true });
  }
}
// scripts/settings/apps/media-sidebar-settings.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin2, ApplicationV2: ApplicationV22 } = foundry.applications.api;
var { reloadConfirm: reloadConfirm2 } = foundry.applications.settings.SettingsConfig;
var { expandObject: expandObject2 } = foundry.utils;

class MediaSidebarSettings extends HandlebarsApplicationMixin2(ApplicationV22) {
  static DEFAULT_OPTIONS = {
    id: "shm-media-history-sidebar-settings",
    tag: "form",
    window: {
      get title() {
        return `share-media.settings.${CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings}.label`;
      },
      contentClasses: ["standard-form"]
    },
    position: {
      width: 500,
      height: 600
    },
    form: {
      handler: MediaSidebarSettings.#onSubmit,
      closeOnSubmit: true
    }
  };
  static PARTS = {
    form: {
      template: "modules/totm/templates/settings/media-sidebar-settings.hbs",
      root: true
    }
  };
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      description: `${CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings}.description`,
      mediaSidebarSettings: game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings)
    };
  }
  static async#onSubmit(_event, _form, formData) {
    const historySettings = expandObject2(formData.object);
    game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings, historySettings);
    await reloadConfirm2({ world: true });
  }
}
// scripts/settings/apps/entity-sharing-settings.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin3, ApplicationV2: ApplicationV23 } = foundry.applications.api;
var { reloadConfirm: reloadConfirm3 } = foundry.applications.settings.SettingsConfig;
var { expandObject: expandObject3 } = foundry.utils;

class EntitySharingSettings extends HandlebarsApplicationMixin3(ApplicationV23) {
  static DEFAULT_OPTIONS = {
    id: "shm-entity-sharing-settings",
    tag: "form",
    window: {
      get title() {
        return `share-media.settings.${CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings}.label`;
      },
      contentClasses: ["standard-form"]
    },
    position: {
      width: 500,
      height: 600
    },
    form: {
      handler: EntitySharingSettings.#onSubmit,
      closeOnSubmit: true
    }
  };
  static PARTS = {
    form: {
      template: "modules/totm/templates/settings/entity-sharing-settings.hbs",
      root: true
    }
  };
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      description: `${CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings}.description`,
      entitySharingSettings: game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings),
      categoryLabels: this.#prepareCategoryLabels()
    };
  }
  #prepareCategoryLabels() {
    return Object.keys(game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings)).reduce((obj, category) => {
      obj[category] = "DOCUMENT." + category.charAt(0).toUpperCase() + category.slice(1);
      return obj;
    }, {});
  }
  static async#onSubmit(_event, _form, formData) {
    const entitySharingSettings = expandObject3(formData.object);
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings, entitySharingSettings);
    await reloadConfirm3({ world: true });
  }
}
// scripts/settings/apps/blacklist-settings.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin4, ApplicationV2: ApplicationV24 } = foundry.applications.api;
var { reloadConfirm: reloadConfirm4 } = foundry.applications.settings.SettingsConfig;

class BlacklistSettings extends HandlebarsApplicationMixin4(ApplicationV24) {
  static DEFAULT_OPTIONS = {
    id: "shm-blacklist",
    tag: "form",
    window: {
      get title() {
        return `share-media.settings.${CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings}.label`;
      },
      contentClasses: ["standard-form"]
    },
    position: {
      width: 400,
      height: "auto"
    },
    form: {
      handler: BlacklistSettings.#onSubmit,
      closeOnSubmit: true
    }
  };
  static PARTS = {
    form: { template: "modules/totm/templates/settings/blacklist-settings.hbs", root: true }
  };
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      description: `${CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings}.description`,
      users: this.#prepareUsers()
    };
  }
  #prepareUsers() {
    const blacklistSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings);
    return game.users.map((user) => ({
      id: user.id,
      name: user.name,
      color: user.color,
      blacklisted: blacklistSettings.includes(user.id)
    }));
  }
  static async#onSubmit(_event, _form, formData) {
    const users = Object.keys(formData.object).filter((key) => formData.object[key]);
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings, users);
    await reloadConfirm4({ world: true });
  }
}
// scripts/settings/settings.mjs
var { ObjectField, ArrayField, StringField, TypedObjectField } = foundry.data.fields;
var initializeSettings = () => {
  registerSettings();
  registerMenus();
};
var registerSettings = () => {
  const settings = CONFIG.shareMedia.CONST.MODULE_SETTINGS;
  game.settings.register("totm", settings.dataVersion, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new StringField({ gmOnly: true })
  });
  game.settings.register("totm", settings.mediaHistory, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new TypedObjectField(new ObjectField, { initial: {}, gmOnly: true })
  });
  game.settings.register("totm", settings.mediaBrowserConfig, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new ObjectField({ initial: {}, gmOnly: true })
  });
  game.settings.register("totm", settings.mediaBrowserFavorites, {
    config: false,
    scope: CONST.SETTING_SCOPES.CLIENT,
    type: new ObjectField({
      initial: {
        "data-/": { source: "data", path: "/", label: "root" },
        "data-assets/": { source: "data", path: "assets/", label: "assets" }
      },
      gmOnly: true
    })
  });
  game.settings.register("totm", settings.mediaBrowserState, {
    config: false,
    scope: CONST.SETTING_SCOPES.CLIENT,
    type: new ObjectField({ initial: {} })
  });
  game.settings.register("totm", settings.rememberMediaBrowserChanges, {
    name: "Remember Media Browser changes",
    hint: "Remember file-name visibility, media column count, directory-panel width, directory-panel state, folder selections/filter state, and Media Browser position between sessions.",
    scope: CONST.SETTING_SCOPES.CLIENT,
    config: true,
    type: Boolean,
    default: true
  });
  game.settings.register("totm", settings.inTransition, {
    name: "In transition",
    hint: "Animation used when shared popout or fullscreen media appears.",
    scope: CONST.SETTING_SCOPES.WORLD,
    config: true,
    type: String,
    choices: {
      none: "None",
      fade: "Fade",
      fadeThroughBlack: "Fade Through Black"
    },
    default: "none"
  });
  game.settings.register("totm", settings.outTransition, {
    name: "Out transition",
    hint: "Animation used when shared popout or fullscreen media is closed or minimized.",
    scope: CONST.SETTING_SCOPES.WORLD,
    config: true,
    type: String,
    choices: {
      none: "None",
      fade: "Fade",
      fadeThroughBlack: "Fade Through Black"
    },
    default: "none"
  });
  game.settings.register("totm", settings.replacePopout, {
    name: "Replace popout",
    hint: "Show popout media without the Foundry window frame. Floating close and minimize controls remain available; minimizing restores the normal Foundry minimized window.",
    scope: CONST.SETTING_SCOPES.WORLD,
    config: true,
    type: Boolean,
    default: false
  });
  game.settings.register("totm", settings.mediaSettings, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new ObjectField({ initial: CONFIG.shareMedia.CONST.MEDIA_SETTINGS, gmOnly: true })
  });
  game.settings.register("totm", settings.mediaSidebarSettings, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new ObjectField({
      initial: CONFIG.shareMedia.CONST.MEDIA_HISTORY_SETTINGS,
      gmOnly: true
    })
  });
  game.settings.register("totm", settings.entitySharingSettings, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new ObjectField({ initial: CONFIG.shareMedia.CONST.ENTITY_SETTINGS, gmOnly: true })
  });
  game.settings.register("totm", settings.blacklistSettings, {
    config: false,
    scope: CONST.SETTING_SCOPES.WORLD,
    type: new ArrayField(new StringField, { initial: [], gmOnly: true })
  });
};
var registerMenus = () => {
  const settings = CONFIG.shareMedia.CONST.MODULE_SETTINGS;
  game.settings.registerMenu("totm", settings.mediaSettings, {
    label: `share-media.settings.${settings.mediaSettings}.label`,
    name: `share-media.settings.${settings.mediaSettings}.name`,
    hint: `share-media.settings.${settings.mediaSettings}.hint`,
    restricted: true,
    type: MediaSettings
  });
  game.settings.registerMenu("totm", settings.mediaSidebarSettings, {
    label: `share-media.settings.${settings.mediaSidebarSettings}.label`,
    name: `share-media.settings.${settings.mediaSidebarSettings}.name`,
    hint: `share-media.settings.${settings.mediaSidebarSettings}.hint`,
    restricted: true,
    type: MediaSidebarSettings
  });
  game.settings.registerMenu("totm", settings.entitySharingSettings, {
    label: `share-media.settings.${settings.entitySharingSettings}.label`,
    name: `share-media.settings.${settings.entitySharingSettings}.name`,
    hint: `share-media.settings.${settings.entitySharingSettings}.hint`,
    restricted: true,
    type: EntitySharingSettings
  });
  game.settings.registerMenu("totm", settings.blacklistSettings, {
    label: `share-media.settings.${settings.blacklistSettings}.label`,
    name: `share-media.settings.${settings.blacklistSettings}.name`,
    hint: `share-media.settings.${settings.blacklistSettings}.hint`,
    restricted: true,
    type: BlacklistSettings
  });
};
// scripts/settings/migrations.mjs
var { isNewerVersion } = foundry.utils;
var MIGRATIONS = [{ version: "2.14.0", handler: migrateTo2140 }];
var runMigrations = async () => {
  if (!game.user.isGM)
    return;
  const currentVersion = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.dataVersion);
  if (!currentVersion) {
    const latestVersion = MIGRATIONS.at(-1)?.version ?? "1.0.0";
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.dataVersion, latestVersion);
    return;
  }
  const toRun = MIGRATIONS.filter((migration) => isNewerVersion(migration.version, currentVersion));
  if (!toRun.length)
    return;
  for (const migration of toRun) {
    await migration.handler();
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.dataVersion, migration.version);
  }
};
async function migrateTo2140() {
  const MEDIA_TILE_NAME = "name";
  const CHAT_MODE_KEY = "chat";
  const OLD_SHEET_MENU_KEY = "sheet";
  const NEW_SHEET_MENU_KEY = "sheetMenu";
  const SHEET_HEADER_KEY = "sheetHeader";
  const MODULE_SETTINGS2 = {
    mediaHistory: "mediaHistory",
    mediaSidebarSettings: "mediaSidebarSettings",
    entitySharingSettings: "entitySharingSettings"
  };
  for (const scene of game.scenes) {
    for (const tile of scene.tiles) {
      const flagName = tile.getFlag("totm", MEDIA_TILE_NAME);
      if (flagName && !tile.name)
        await tile.update({ name: flagName });
      if (flagName)
        await tile.unsetFlag("totm", MEDIA_TILE_NAME);
    }
  }
  if (ui["shm-media-sidebar"].mediaCollection) {
    const collection = new Collection(ui["shm-media-sidebar"].mediaCollection.entries());
    collection.map((media) => {
      if (!media.settings.targetUsers)
        media.settings.targetUsers = media.targetUsers ?? [];
      if (media.targetUsers)
        delete media.targetUsers;
    });
    await game.settings.set("totm", MODULE_SETTINGS2.mediaHistory, Object.fromEntries(collection.entries()));
  }
  let mediaSidebarSettings;
  try {
    mediaSidebarSettings = game.settings.get("totm", MODULE_SETTINGS2.mediaSidebarSettings);
  } catch {
    mediaSidebarSettings = null;
  }
  if (mediaSidebarSettings) {
    if (!Object.hasOwn(mediaSidebarSettings?.layers, CHAT_MODE_KEY)) {
      const entries = Object.entries(mediaSidebarSettings.layers);
      mediaSidebarSettings.layers = Object.fromEntries([
        ...entries.slice(0, -1),
        [CHAT_MODE_KEY, true],
        ...entries.slice(-1)
      ]);
      await game.settings.set("totm", MODULE_SETTINGS2.mediaSidebarSettings, mediaSidebarSettings);
    }
  }
  let entitySharingSettings;
  try {
    entitySharingSettings = game.settings.get("totm", MODULE_SETTINGS2.entitySharingSettings);
  } catch {
    entitySharingSettings = null;
  }
  if (entitySharingSettings) {
    for (const category of ["actors", "items"]) {
      if (Object.hasOwn(entitySharingSettings?.[category], OLD_SHEET_MENU_KEY)) {
        const value = entitySharingSettings[category][OLD_SHEET_MENU_KEY];
        delete entitySharingSettings[category][OLD_SHEET_MENU_KEY];
        entitySharingSettings[category] = Object.fromEntries([
          [NEW_SHEET_MENU_KEY, value],
          ...Object.entries(entitySharingSettings[category])
        ]);
      }
    }
    await game.settings.set("totm", MODULE_SETTINGS2.entitySharingSettings, entitySharingSettings);
  }
  if (entitySharingSettings) {
    for (const category of ["actors", "items"]) {
      if (!Object.hasOwn(entitySharingSettings?.[category], SHEET_HEADER_KEY)) {
        entitySharingSettings[category] = Object.fromEntries([
          [SHEET_HEADER_KEY, true],
          ...Object.entries(entitySharingSettings[category])
        ]);
      }
    }
    await game.settings.set("totm", MODULE_SETTINGS2.entitySharingSettings, entitySharingSettings);
  }
}
// scripts/ui/_module.mjs
var exports__module2 = {};
__export(exports__module2, {
  registerMediaSidebar: () => registerMediaSidebar,
  MediaSidebar: () => MediaSidebar,
  MediaOverlay: () => MediaOverlay,
  MediaDetector: () => MediaDetector,
  MediaBrowser: () => MediaBrowser
});

// scripts/ui/media-detector.mjs
var { ApplicationV2: ApplicationV25 } = foundry.applications.api;
var { isSubclass } = foundry.utils;

class MediaDetector {
  constructor() {
    if (!game.user.isGM)
      return {};
    if (game.modules.shareMedia.ui.detector)
      throw new Error("You may not re-construct the singleton MediaDetector.");
    this.#activateHooks();
  }
  element = null;
  #activateHooks() {
    for (const hook of CONFIG.shareMedia.CONST.MEDIA_HOOKS) {
      Hooks.on(hook.on, this.#activateEventListeners.bind(this, hook));
    }
  }
  #activateEventListeners(hook, ...args) {
    const { application, element, options } = this.#parseHooksArgs(...args);
    if (!options.isFirstRender)
      return;
    element.addEventListener("pointerenter", this.#onPointerEnter.bind(this, hook, application), true);
    element.addEventListener("pointerleave", this.#onPointerLeave.bind(this), true);
  }
  #onPointerEnter(hook, application, event) {
    const { target: element, relatedTarget: previousElement } = event;
    if (game.modules.shareMedia.ui.overlay.element?.contains(previousElement))
      return;
    if (!element.parentElement?.closest(hook.htmlContext.join()))
      return;
    if (!this.#isValidMedia(element))
      return;
    this.enter(element, application, hook);
  }
  async enter(element, application, hook) {
    this.element = element;
    await game.modules.shareMedia.ui.overlay.activate(element, application, hook.htmlContext);
  }
  #onPointerLeave(event) {
    const { target: element, relatedTarget: nextElement } = event;
    if (!this.element || element !== this.element && !game.modules.shareMedia.ui.overlay.element?.contains(element) || game.modules.shareMedia.ui.overlay.element?.contains(nextElement) || nextElement === this.element)
      return;
    this.leave();
  }
  async leave() {
    this.element = null;
    await game.modules.shareMedia.ui.overlay.deactivate();
  }
  #parseHooksArgs(...args) {
    const [application] = args;
    const isV2 = application instanceof ApplicationV25;
    if (isV2) {
      const [, element, , options] = args;
      return { application, element, options };
    }
    const [, html] = args;
    return {
      application,
      element: html[0],
      options: { isFirstRender: application._priorState <= 0 }
    };
  }
  #isValidMedia(element) {
    const tagName = element.tagName.toLowerCase();
    const validator = CONFIG.shareMedia.CONST.MEDIA_VALIDATORS[tagName];
    return validator ? validator(element) : false;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.ui.MediaDetector;
    if (!isSubclass(Class, MediaDetector)) {
      console.warn("Configured MediaDetector override must be a subclass of MediaDetector.");
      Class = MediaDetector;
    }
    return Class;
  }
}
// scripts/ui/media-overlay.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin5, ApplicationV2: ApplicationV26 } = foundry.applications.api;
var { isSubclass: isSubclass2, getProperty, setProperty, mergeObject } = foundry.utils;

class MediaOverlay extends HandlebarsApplicationMixin5(ApplicationV26) {
  constructor(options = {}) {
    if (!game.user.isGM)
      return {};
    if (game.modules.shareMedia.ui.overlay)
      throw new Error("You may not re-construct the singleton MediaOverlay.");
    super(options);
  }
  targetElement = null;
  targetApplication = null;
  htmlContext = null;
  static OVERLAY_MARGIN_PX = 5;
  static MINIMUM_AVAILABLE_SPACE = 220;
  static DEFAULT_OPTIONS = {
    tag: "aside",
    id: "shm-overlay",
    classes: ["shm"],
    window: {
      positioned: false,
      frame: false
    },
    actions: {
      configureSetting: MediaOverlay.#onConfigureSetting,
      share: MediaOverlay.#onShare
    }
  };
  static PARTS = {
    overlay: { template: "modules/totm/templates/ui/media-overlay.hbs", root: true }
  };
  #active = false;
  #stylesAndRectsCache = null;
  #onHideListener = null;
  #settingsKey = "settings";
  get isNotRenderable() {
    return this.rendered && this.element && !this.element.isConnected;
  }
  get isAlive() {
    return this.targetElement && this.targetApplication && this.element && this.element.isConnected;
  }
  get targetElementSource() {
    if (!this.targetElement)
      return null;
    return game.modules.shareMedia.utils.getMediaSource(this.targetElement);
  }
  get targetElementEscapedSource() {
    if (!this.targetElement)
      return null;
    return game.modules.shareMedia.utils.escapeSource(this.targetElementSource);
  }
  get targetElementSettings() {
    if (!this.targetElement || !this.targetApplication)
      return { key: "", settings: {} };
    const { browser } = game.modules.shareMedia.ui;
    const flag = this.targetApplication instanceof browser ? this.settingsFromMediaBrowser : this.settingsFromDocument;
    const key = this.targetElementEscapedSource;
    const storedSettings = getProperty(flag, key) ?? {};
    const mediaSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings);
    const settings2 = mergeObject(mediaSettings, storedSettings, { inplace: false });
    return { key, settings: settings2 };
  }
  get settingsFromDocument() {
    return this.targetApplication.document.getFlag("totm", this.#settingsKey) ?? {};
  }
  get settingsFromMediaBrowser() {
    return game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserConfig) ?? {};
  }
  async activate(element, application, context) {
    this.targetElement = element;
    this.targetApplication = application;
    this.htmlContext = context;
    if (this.isNotRenderable) {
      await this.close({ animate: false });
      return await this.activate(element, application, context);
    }
    await this.render(true);
    await this.#show();
    Hooks.callAll("shareMedia.activateOverlay", this, element, application, context);
    return this;
  }
  async deactivate() {
    if (!this.isAlive) {
      return await this.close({ animate: false });
    }
    await this.#hide();
    Hooks.callAll("shareMedia.deactivateOverlay", this);
    return this;
  }
  async#show() {
    if (this.#active || !this.isAlive)
      return;
    this.#clearHidingListener();
    this.#active = true;
    this.element.classList.add("active");
    await game.modules.shareMedia.utils.nextAnimationFrames();
    this.element.classList.add("show");
  }
  async#hide() {
    if (!this.#active || !this.isAlive)
      return;
    this.#active = false;
    this._resetState();
    this.element.classList.remove("show");
    this.#onHideListener = this.#createOnHideListener();
    this.element.addEventListener("transitionend", this.#onHideListener, { once: true });
  }
  #createOnHideListener() {
    return () => {
      if (!this.#active && this.element) {
        this.element.classList.remove("active");
        document.body.append(this.element);
      }
      this._resetAll();
    };
  }
  #clearHidingListener() {
    if (this.#onHideListener) {
      this.element?.removeEventListener("transitionend", this.#onHideListener);
      this.#onHideListener = null;
    }
  }
  async _prepareContext(options) {
    const { parentElementRect, targetElementRect, targetElementPaddingLeft } = this.#getStylesAndRects();
    const availableSpace = parentElementRect.right - (targetElementRect.left + targetElementPaddingLeft);
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      rightToLeft: availableSpace <= this.constructor.MINIMUM_AVAILABLE_SPACE,
      mediaActions: this.#prepareActions(),
      mediaSettings: this.#prepareSettings()
    };
  }
  #prepareActions() {
    const actions = CONFIG.shareMedia.CONST.MEDIA_ACTIONS;
    return Object.entries(actions).reduce((acc, [mode, items]) => {
      acc[mode] = items.map((item) => {
        item.label = `${item.i18nKey}.label`;
        item.description = `${item.i18nKey}.description`;
        item.icon = item.i18nKey;
        return item;
      });
      return acc;
    }, {});
  }
  #prepareSettings() {
    const settings2 = this.targetElementSettings.settings;
    return Object.entries(settings2).reduce((acc, [category, options]) => {
      const validator = CONFIG.shareMedia.CONST.MEDIA_SETTINGS_VALIDATORS[category];
      if (!validator)
        throw new Error(`Missing validator for setting "${category}".`);
      const isVisible = validator(this.targetElementSource);
      acc[category] = {
        category,
        label: `categories.${category}`,
        isVisible
      };
      acc[category].options = Object.entries(options).map(([name, value]) => ({
        name,
        value,
        icon: name,
        label: `${name}.label`,
        description: `${name}.description`
      }));
      return acc;
    }, {});
  }
  static async#onConfigureSetting(_event, target) {
    if (!this.targetElement || !this.targetApplication)
      return;
    const dataset = target.dataset;
    const { browser } = game.modules.shareMedia.ui;
    const setting = this.targetApplication instanceof browser ? await this.#configureMediaBrowserSetting(dataset.category, dataset.setting) : await this.#configureDocumentSetting(dataset.category, dataset.setting);
    target.classList.toggle("active", setting);
  }
  async#configureDocumentSetting(categoryKey, settingKey) {
    const { key, settings: settings2 } = this.targetElementSettings;
    const setting = getProperty(settings2, `${categoryKey}.${settingKey}`) ?? false;
    const updateKey = `flags.totm.${this.#settingsKey}.${key}.${categoryKey}.${settingKey}`;
    await this.targetApplication.document.update({ [updateKey]: !setting }, { render: false });
    return !setting;
  }
  async#configureMediaBrowserSetting(categoryKey, settingKey) {
    const { key, settings: settings2 } = this.targetElementSettings;
    const setting = getProperty(settings2, `${categoryKey}.${settingKey}`) ?? false;
    const updateKey = `${key}.${categoryKey}.${settingKey}`;
    const store = this.settingsFromMediaBrowser;
    setProperty(store, updateKey, !setting);
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserConfig, store);
    return !setting;
  }
  static async#onShare(_event, target) {
    const settings2 = this.targetElementSettings.settings;
    const mode = target.dataset.mode;
    const optionsSettings = game.modules.shareMedia.utils.getMediaSettings(this.targetElementSource, mode, settings2);
    const options = {
      src: this.targetElementSource,
      mode,
      optionName: target.dataset.optionName,
      optionValue: target.dataset.optionValue,
      ...optionsSettings
    };
    await game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  _canRender(options) {
    if (!this.targetApplication || !this.targetElement) {
      this._resetAll();
      return false;
    }
    const isV2 = this.targetApplication instanceof ApplicationV26;
    const applicationElement = isV2 ? this.targetApplication.element : this.targetApplication._element[0];
    if (!applicationElement?.isConnected || !this.targetElement?.isConnected) {
      this._resetAll();
      return false;
    }
    return super._canRender(options);
  }
  async _onRender(context, options) {
    super._onRender(context, options);
    const {
      parentElement,
      parentElementStyles,
      parentElementRect,
      targetElementRect,
      targetElementPaddingTop,
      targetElementPaddingLeft,
      targetElementPaddingRight
    } = this.#getStylesAndRects();
    if (!parentElement)
      return this._resetAll();
    parentElement.append(this.element);
    if (parentElementStyles.position === "static") {
      parentElement.style.position = "relative";
      const editButton = parentElement.parentElement.querySelector(":scope > .editor-edit");
      if (editButton)
        editButton.style.zIndex = "1";
    }
    let top, horizontalProperty, horizontalPosition;
    top = targetElementRect.top - parentElementRect.top + targetElementPaddingTop + parentElement.scrollTop;
    if (context.rightToLeft) {
      horizontalProperty = "right";
      horizontalPosition = parentElementRect.right - targetElementRect.right + targetElementPaddingRight + parentElement.scrollLeft;
    } else {
      horizontalProperty = "left";
      horizontalPosition = targetElementRect.left - parentElementRect.left + targetElementPaddingLeft + parentElement.scrollLeft;
    }
    top = top < 0 ? 0 : top;
    horizontalPosition = horizontalPosition < 0 ? 0 : horizontalPosition;
    top += this.constructor.OVERLAY_MARGIN_PX;
    horizontalPosition += this.constructor.OVERLAY_MARGIN_PX;
    this.element.style.setProperty("top", `${top}px`, "important");
    this.element.style.setProperty(horizontalProperty, `${horizontalPosition}px`, "important");
    this.element.style.removeProperty(horizontalProperty === "left" ? "right" : "left");
  }
  _onClose(options) {
    super._onClose(options);
    this._resetAll();
  }
  _resetAll() {
    this._resetState();
    this._resetDOM();
  }
  _resetState() {
    this.targetElement = null;
    this.targetApplication = null;
    this.htmlContext = null;
    this.#stylesAndRectsCache = null;
    this.#active = false;
  }
  _resetDOM() {
    this.#clearHidingListener();
    if (this.element)
      this.element.classList.value = "shm";
  }
  #getStylesAndRects() {
    if (this.#stylesAndRectsCache) {
      return this.#stylesAndRectsCache;
    }
    const parentElement = this.targetElement.closest(this.htmlContext.join()) ?? this.targetElement.parentElement;
    const parentElementStyles = getComputedStyle(parentElement);
    const parentElementRect = parentElement.getBoundingClientRect();
    const targetElementStyles = getComputedStyle(this.targetElement);
    const targetElementRect = this.targetElement.getBoundingClientRect();
    const targetElementPaddingTop = parseInt(targetElementStyles.paddingTop, 10) || 0;
    const targetElementPaddingLeft = parseInt(targetElementStyles.paddingLeft, 10) || 0;
    const targetElementPaddingRight = parseInt(targetElementStyles.paddingRight, 10) || 0;
    this.#stylesAndRectsCache = {
      parentElement,
      parentElementStyles,
      parentElementRect,
      targetElementStyles,
      targetElementRect,
      targetElementPaddingTop,
      targetElementPaddingLeft,
      targetElementPaddingRight
    };
    return this.#stylesAndRectsCache;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.ui.MediaOverlay;
    if (!isSubclass2(Class, MediaOverlay)) {
      console.warn("Configured MediaOverlay override must be a subclass of MediaOverlay.");
      Class = MediaOverlay;
    }
    return Class;
  }
}
// scripts/ui/media-sidebar.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin6, DialogV2 } = foundry.applications.api;
var { AbstractSidebarTab } = foundry.applications.sidebar;
var { isSubclass: isSubclass3, Semaphore, timeSince, Collection: Collection2 } = foundry.utils;
var { renderTemplate } = foundry.applications.handlebars;
var { queryMany } = User;

class MediaSidebar extends HandlebarsApplicationMixin6(AbstractSidebarTab) {
  constructor(options = {}) {
    super(options);
    if (!this.isPopout)
      this._registerUserQueries();
  }
  static BATCH_SIZE = 10;
  static UPDATE_TIMESTAMP_FREQUENCY = 1000 * 60;
  static DEFAULT_OPTIONS = {
    classes: ["directory", "flexcol"],
    position: {
      top: 15
    },
    window: {
      title: "share-media.ui.sidebar.label",
      get icon() {
        return `fa ${CONFIG.shareMedia.CONST.ICONS.sidebar}`;
      }
    },
    actions: {
      shareLink: MediaSidebar.#onShareLink,
      clearHistory: MediaSidebar.#onClearHistory,
      clearMedia: MediaSidebar.#onClearMedia,
      showMedia: MediaSidebar.#onShowMedia,
      shareMedia: MediaSidebar.#onShareMedia,
      jumpToBottom: MediaSidebar.#onJumpToBottom
    }
  };
  static tabName = "shm-media-sidebar";
  static PARTS = {
    sidebar: { template: "modules/totm/templates/ui/media-sidebar.hbs", root: true }
  };
  #sidebarSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings);
  #firstViewed = false;
  #mediaLog = null;
  #mediaLoadingMessage = null;
  #isAtBottom = true;
  #jumpToBottom = null;
  #lastId = null;
  #renderingQueue = new Semaphore(1);
  #renderingBatch = false;
  get mediaCollection() {
    return game["shm-media-collection"];
  }
  async storeMedia(src, settings2 = {}) {
    if (!game.user.isGM)
      return;
    const collection = new Collection2(this.mediaCollection.entries());
    const key = game.modules.shareMedia.utils.escapeSource(src);
    const players = (settings2.targetUsers ?? []).filter((userId) => !game.users.get(userId).isGM);
    let media;
    if (collection.has(key)) {
      media = { ...collection.get(key) };
      media.timestamp = Date.now();
      media.settings = {
        ...settings2,
        targetUsers: [...new Set([...media.settings.targetUsers, ...players])]
      };
      collection.delete(key);
    } else {
      media = {
        id: key,
        timestamp: Date.now(),
        src,
        settings: { ...settings2, targetUsers: players }
      };
    }
    collection.set(key, media);
    await this.#setRemoteStorage(collection);
    Hooks.callAll("shareMedia.storeMedia", media, collection);
    const usersToQuery = game.users.filter((user) => user.active && (user.isGM || media.settings.targetUsers.includes(user.id)));
    queryMany(usersToQuery, "share-media.addMedia", media);
  }
  async deleteMedia(id) {
    if (!game.user.isGM)
      return;
    if (!this.mediaCollection.has(id))
      return;
    const collection = new Collection2(this.mediaCollection.entries());
    const targetUsers = [...this.mediaCollection.get(id).settings.targetUsers];
    collection.delete(id);
    await this.#setRemoteStorage(collection);
    Hooks.callAll("shareMedia.deleteMedia", id, collection);
    const usersToQuery = game.users.filter((user) => user.active && (user.isGM || targetUsers.includes(user.id)));
    queryMany(usersToQuery, "share-media.removeMedia", { id, options: { animate: true } });
  }
  async deleteHistory() {
    if (!game.user.isGM)
      return;
    await this.#setRemoteStorage(new Collection2([]));
    Hooks.callAll("shareMedia.deleteHistory");
    const usersToQuery = game.users.filter((user) => user.active);
    queryMany(usersToQuery, "share-media.flushMedia");
  }
  async#setRemoteStorage(value) {
    if (!game.user.isGM)
      return;
    return game.settings.set("totm", CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaHistory, Object.fromEntries(value.entries()));
  }
  _registerUserQueries() {
    CONFIG.queries["share-media.addMedia"] = this._addMedia.bind(this);
    CONFIG.queries["share-media.removeMedia"] = this._removeMedia.bind(this);
    CONFIG.queries["share-media.flushMedia"] = this._flushMedia.bind(this);
  }
  async _addMedia(media) {
    if (!this.isPopout && this.mediaCollection.has(media.id))
      this.mediaCollection.delete(media.id);
    if (!this.isPopout)
      this.mediaCollection.set(media.id, media);
    if (!this.#sidebarSettings.enabled)
      return;
    if (this.#sidebarSettings.gmOnly && !game.user.isGM)
      return;
    return this.#renderingQueue.add(async () => {
      await this.#doRemoveMedia(media.id);
      await this.#doAddMedia(media);
    });
  }
  async#doAddMedia(media) {
    if (!this.rendered)
      return;
    if (!this.#lastId)
      this.#lastId = media.id;
    const doc = await this._processAndRenderMedia([media]);
    const wasAtBottom = this.#isAtBottom;
    this.#mediaLog.append(...doc.body.childNodes);
    if (wasAtBottom)
      this.scrollBottom();
    this.popout?._addMedia(media);
    if (this.isPopout)
      this.setPosition();
  }
  async _removeMedia({ id, options = {} }) {
    if (!this.isPopout && this.mediaCollection.has(id))
      this.mediaCollection.delete(id);
    if (!this.#sidebarSettings.enabled)
      return;
    if (this.#sidebarSettings.gmOnly && !game.user.isGM)
      return;
    return this.#renderingQueue.add(this.#doRemoveMedia.bind(this), id, options);
  }
  async#doRemoveMedia(id, { animate = false } = {}) {
    if (!this.rendered)
      return;
    const li = this.#mediaLog.querySelector(`li[data-media-id="${id}"]`);
    if (li) {
      if (id === this.#lastId)
        this.#lastId = li.nextElementSibling?.dataset.mediaId ?? null;
      const removeAndScroll = () => {
        li.remove();
        this.#onScrollLog();
        if (this.isPopout)
          this.setPosition();
      };
      if (animate) {
        li.classList.add("deleting");
        li.animate({ height: [`${li.getBoundingClientRect().height}px`, "0"] }, { duration: 250, easing: "ease" }).finished.then(() => {
          removeAndScroll();
        });
      } else {
        removeAndScroll();
      }
    }
    this.popout?._removeMedia({ id, options: { animate } });
  }
  async _flushMedia() {
    if (!this.isPopout)
      this.mediaCollection.clear();
    if (!this.#sidebarSettings.enabled)
      return;
    if (this.#sidebarSettings.gmOnly && !game.user.isGM)
      return;
    return this.#renderingQueue.add(this.#doFlushMedia.bind(this));
  }
  async#doFlushMedia() {
    if (!this.rendered)
      return;
    this.#mediaLog.innerHTML = "";
    this.popout?._flushMedia();
    if (this.isPopout)
      this.setPosition();
  }
  async _renderBatch(size) {
    if (this.#renderingBatch)
      return;
    if (!this.#sidebarSettings.enabled)
      return;
    if (this.#sidebarSettings.gmOnly && !game.user.isGM)
      return;
    this.#renderingBatch = true;
    return this.#renderingQueue.add(this.#doRenderBatch.bind(this), size);
  }
  async#doRenderBatch(size) {
    if (!this.rendered) {
      this.#renderingBatch = false;
      return;
    }
    const mediaList = game.user.isGM ? this.mediaCollection.contents : this.mediaCollection.contents.filter((media) => media.settings.targetUsers.includes(game.user.id));
    let lastIdx = mediaList.findIndex((media) => media.id === this.#lastId);
    lastIdx = lastIdx > -1 ? lastIdx : mediaList.length;
    if (!lastIdx) {
      this.#renderingBatch = false;
      return;
    }
    setTimeout(() => {
      if (this.#renderingBatch)
        this.#mediaLoadingMessage.removeAttribute("hidden");
    }, 50);
    const targetIdx = Math.max(lastIdx - size, 0);
    const mediaListBatched = mediaList.slice(targetIdx, lastIdx);
    const doc = await this._processAndRenderMedia(mediaListBatched);
    this.#mediaLog.prepend(...doc.body.childNodes);
    this.#mediaLoadingMessage.setAttribute("hidden", "");
    this.#lastId = mediaListBatched.at(0).id;
    this.#renderingBatch = false;
  }
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS
    };
  }
  static async#onShareLink(_event, _target) {
    await new game.modules.shareMedia.shareables.apps.shareSelector({ link: true }).render({
      force: true
    });
  }
  static async#onClearHistory(_event, _target) {
    if (!game.user.isGM)
      return;
    const confirm = await DialogV2.confirm({
      window: {
        title: "share-media.ui.sidebar.label",
        icon: `fa ${CONFIG.shareMedia.CONST.ICONS.clear}`
      },
      content: `<p>${_loc("share-media.ui.sidebar.header.clear.description")}</p>`
    });
    if (confirm) {
      this.deleteHistory();
    }
  }
  static #onClearMedia(_event, target) {
    if (!game.user.isGM)
      return;
    const { mediaId } = target.closest("[data-media-id]")?.dataset ?? {};
    const media = this.mediaCollection.get(mediaId);
    if (media)
      this.deleteMedia(media.id);
  }
  static async#onShowMedia(_event, target) {
    const { mediaId } = target.dataset ?? {};
    const media = this.mediaCollection.get(mediaId);
    if (!media)
      return;
    const mode = CONFIG.shareMedia.CONST.LAYERS_MODES.popout;
    const settings2 = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings);
    game.modules.shareMedia.utils.applySettingsToMediaOptions(mode, { settings: settings2 }, media.settings);
    const optionsSettings = game.modules.shareMedia.utils.getMediaSettings(media.src, mode, settings2);
    const layer = new game.modules.shareMedia.layers[mode]({
      src: media.src,
      ...optionsSettings
    });
    await layer.render({ force: true });
  }
  static async#onShareMedia(_event, target) {
    if (!game.user.isGM)
      return;
    const li = target.closest(".media-item[data-media-id]");
    const media = this.mediaCollection.get(li?.dataset?.mediaId);
    if (!media?.id)
      return;
    await new game.modules.shareMedia.shareables.apps.shareSelector({
      src: media.src,
      settings: media.settings
    }).render({ force: true });
  }
  static async#onJumpToBottom(_event, _target) {
    this.scrollBottom();
  }
  #onScrollLog(event) {
    if (!this.rendered)
      return;
    const log = event?.currentTarget ?? this.#mediaLog;
    const pct = log.scrollTop / (log.scrollHeight - log.clientHeight);
    this.#isAtBottom = pct > 0.99 || Number.isNaN(pct);
    this.#jumpToBottom.toggleAttribute("hidden", this.#isAtBottom);
    log.classList.toggle("scrolled", !this.#isAtBottom);
    const top = log.querySelector("li.media-item");
    if (pct < 0.01) {
      this._renderBatch(this.constructor.BATCH_SIZE).then(() => {
        if (top)
          log.scrollTop = top.offsetTop;
      });
    }
  }
  #updateTimestamps(element) {
    for (const li of element.querySelectorAll(".media-item[data-media-id]")) {
      const media = this.mediaCollection.get(li?.dataset?.mediaId);
      if (!media?.timestamp)
        return;
      const stamp = li.querySelector(".media-timestamp");
      if (stamp)
        stamp.textContent = timeSince(media.timestamp);
    }
  }
  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    if (this.rendered)
      options.parts = [];
  }
  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    this.#mediaLog = this.element.querySelector(".media-log");
    this.#mediaLoadingMessage = this.element.querySelector(".loading");
    this.#jumpToBottom = this.element.querySelector(".jump-to-bottom");
    this.#mediaLog.addEventListener("scroll", this.#onScrollLog.bind(this), { passive: true });
    if (!this.isPopout) {
      setInterval(this.#updateTimestamps.bind(this, document), this.constructor.UPDATE_TIMESTAMP_FREQUENCY);
    }
  }
  async _postRender(context, options) {
    await super._postRender(context, options);
    if (options.isFirstRender && this.isPopout) {
      this._renderBatch(this.constructor.BATCH_SIZE).then(() => this.scrollBottom());
    }
  }
  _onClose(options) {
    super._onClose(options);
    this.#mediaLog = null;
    this.#mediaLoadingMessage = null;
    this.#jumpToBottom = null;
    this.#lastId = null;
  }
  _onActivate() {
    super._onActivate();
    if (!this.#firstViewed && !this.isPopout) {
      this.#firstViewed = true;
      this._renderBatch(this.constructor.BATCH_SIZE).then(() => this.scrollBottom());
    }
  }
  scrollBottom() {
    if (!this.rendered)
      return;
    setTimeout(async () => {
      await game.modules.shareMedia.utils.nextAnimationFrames();
      this.#mediaLog.scrollHeight;
      await game.modules.shareMedia.utils.nextAnimationFrames();
      this.#mediaLog.scrollTop = 2147483583;
    }, 10);
  }
  async _processAndRenderMedia(mediaList) {
    const enrichedMediaList = mediaList.map((media) => ({
      ...media,
      isVideo: game.modules.shareMedia.utils.isVideo(media.src),
      targetUsers: game.user.isGM ? media.settings.targetUsers?.reduce((acc, userId) => {
        const user = game.users.get(userId);
        if (user)
          acc.push({ color: user.color, name: user.name });
        return acc;
      }, []) || [] : media.settings.targetUsers
    }));
    const template = await renderTemplate("modules/totm/templates/ui/media-sidebar-list.hbs", {
      isGM: game.user.isGM,
      icons: CONFIG.shareMedia.CONST.ICONS,
      mediaList: enrichedMediaList
    });
    const doc = await this.#parseAndPreloadTemplate(template);
    this.#updateTimestamps(doc);
    return doc;
  }
  async#parseAndPreloadTemplate(template) {
    const doc = new DOMParser().parseFromString(template, "text/html");
    const mediaElements = doc.body.querySelectorAll("img, video");
    const loadPromises = [];
    for (const media of mediaElements) {
      const src = media.dataset.src;
      if (!src)
        continue;
      const isVideo2 = media.tagName === "VIDEO";
      const preloader = isVideo2 ? document.createElement("video") : new Image;
      if (isVideo2)
        preloader.preload = "metadata";
      const loadPromise = new Promise((resolve) => {
        preloader[isVideo2 ? "onloadedmetadata" : "onload"] = resolve;
        preloader.onerror = resolve;
        preloader.src = src;
      });
      loadPromises.push(loadPromise);
      media.src = src;
      delete media.dataset.src;
    }
    await Promise.all(loadPromises);
    return doc;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.ui.MediaSidebar;
    if (!isSubclass3(Class, MediaSidebar)) {
      console.warn("Configured MediaSidebar override must be a subclass of MediaSidebar.");
      Class = MediaSidebar;
    }
    return Class;
  }
}
// scripts/ui/media-browser.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin7, ApplicationV2: ApplicationV27, DialogV2: DialogV22 } = foundry.applications.api;
var { implementation: FilePicker } = foundry.applications.apps.FilePicker;
var { implementation: DragDrop } = foundry.applications.ux.DragDrop;
var { SearchFilter } = foundry.applications.ux;
var { isSubclass: isSubclass4, escapeHTML, deepClone } = foundry.utils;

class MediaBrowser extends HandlebarsApplicationMixin7(ApplicationV27) {
  constructor(options = {}) {
    super(options);
    if (MediaBrowser._instance)
      return MediaBrowser._instance;
    MediaBrowser._instance = this;
    this._restoreRememberedState();
  }
  target = this.constructor.LAST_STATE.target;
  displayNames = this.constructor.LAST_STATE.displayNames;
  sidebarExpanded = this.constructor.LAST_STATE.sidebarExpanded;
  sidebarWidth = this.constructor.LAST_STATE.sidebarWidth;
  layouts = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5
  };
  layout = this.constructor.LAST_STATE.layout;
  nodes = new Map;
  selectedFolders = new Set(this.constructor.LAST_STATE.selectedFolders);
  folderFilterActive = this.constructor.LAST_STATE.folderFilterActive;
  static DEFAULT_OPTIONS = {
    id: "shm-media-browser",
    window: {
      title: "share-media.ui.browser.label",
      get icon() {
        return `fa ${CONFIG.shareMedia.CONST.ICONS.mediaBrowser}`;
      },
      resizable: true
    },
    position: { height: 550 },
    actions: {
      backTraverse: MediaBrowser.#onBackTraverse,
      createDirectory: MediaBrowser.#onCreateDirectory,
      toggleSidebar: MediaBrowser.#onToggleSidebar,
      toggleDir: MediaBrowser.#onToggleDir,
      toggleFolderSelection: MediaBrowser.#onToggleFolderSelection,
      toggleFolderFilter: MediaBrowser.#onToggleFolderFilter,
      showMedia: MediaBrowser.#onShowMedia,
      toggleNames: MediaBrowser.#onToggleNames,
      toggleFavorites: MediaBrowser.#onToggleFavorites,
      goToFavorite: MediaBrowser.#onGoToFavorite,
      setFavorite: MediaBrowser.#onSetFavorite,
      removeFavorite: MediaBrowser.#onRemoveFavorite
    }
  };
  static PARTS = {
    header: { template: "modules/totm/templates/ui/browser-header.hbs" },
    sidebar: {
      template: "modules/totm/templates/ui/browser-sidebar.hbs",
      scrollable: [""]
    },
    body: {
      template: "modules/totm/templates/ui/browser-body.hbs",
      scrollable: [""]
    }
  };
  static MEDIA_EXTENSIONS = [
    ...Object.keys(CONST.IMAGE_FILE_EXTENSIONS),
    ...Object.keys(CONST.VIDEO_FILE_EXTENSIONS)
  ].map((ext) => `.${ext}`);
  static LAST_STATE = {
    target: "",
    sidebarExpanded: true,
    sidebarWidth: null,
    position: null,
    displayNames: false,
    layout: 2,
    selectedFolders: [],
    folderFilterActive: false
  };
  static SCROLLBAR_WIDTH = null;
  static _instance = null;
  static _openedFromSceneControl = false;
  static _returnSceneControl = null;
  #search = new SearchFilter({
    inputSelector: "input[name=filter]",
    contentSelector: "section.body",
    callback: this._onSearchFilter.bind(this)
  });
  #dragCounter = 0;
  #favoritesListener = null;
  #sidebarResizeMoveListener = null;
  #sidebarResizeUpListener = null;
  _restoreRememberedState() {
    const keys = CONFIG.shareMedia.CONST.MODULE_SETTINGS;
    if (!game.settings.get("totm", keys.rememberMediaBrowserChanges))
      return;
    const stored = game.settings.get("totm", keys.mediaBrowserState) ?? {};
    const state = this.constructor.LAST_STATE;
    if (typeof stored.displayNames === "boolean")
      state.displayNames = stored.displayNames;
    if (Number.isInteger(stored.layout) && this.layouts[stored.layout])
      state.layout = stored.layout;
    if (typeof stored.sidebarExpanded === "boolean")
      state.sidebarExpanded = stored.sidebarExpanded;
    if (Number.isFinite(stored.sidebarWidth))
      state.sidebarWidth = Math.max(120, Math.min(600, stored.sidebarWidth));
    if (stored.position && typeof stored.position === "object")
      state.position = stored.position;
    if (Array.isArray(stored.selectedFolders))
      state.selectedFolders = stored.selectedFolders.filter((path) => typeof path === "string");
    if (typeof stored.folderFilterActive === "boolean")
      state.folderFilterActive = stored.folderFilterActive;
    this.displayNames = state.displayNames;
    this.layout = state.layout;
    this.sidebarExpanded = state.sidebarExpanded;
    this.sidebarWidth = state.sidebarWidth;
    this.selectedFolders = new Set(state.selectedFolders);
    this.folderFilterActive = state.folderFilterActive;
  }
  async _persistRememberedState() {
    const keys = CONFIG.shareMedia.CONST.MODULE_SETTINGS;
    if (!game.settings.get("totm", keys.rememberMediaBrowserChanges))
      return;
    const state = {
      displayNames: this.displayNames,
      layout: this.layout,
      sidebarExpanded: this.sidebarExpanded,
      sidebarWidth: this.sidebarWidth,
      selectedFolders: [...this.selectedFolders],
      folderFilterActive: this.folderFilterActive,
      position: this.constructor.LAST_STATE.position
    };
    await game.settings.set("totm", keys.mediaBrowserState, state);
  }
  _applySidebarWidth() {
    if (!this.element || !Number.isFinite(this.sidebarWidth))
      return;
    this.element.style.setProperty("--shm-sidebar-width", `${this.sidebarWidth}px`);
  }
  _initializeSidebarResizer() {
    if (!this.element || this.element.querySelector(".sidebar-resizer"))
      return;
    const content = this.element.querySelector(".window-content");
    if (!content)
      return;
    const handle = document.createElement("div");
    handle.className = "sidebar-resizer";
    handle.setAttribute("role", "separator");
    handle.setAttribute("aria-orientation", "vertical");
    handle.dataset.tooltip = "Resize directory panel";
    handle.addEventListener("pointerdown", (event) => this._startSidebarResize(event));
    content.append(handle);
  }
  _startSidebarResize(event) {
    if (!this.sidebarExpanded || event.button !== 0)
      return;
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = Number.isFinite(this.sidebarWidth) ? this.sidebarWidth : 192;
    this.element.classList.add("resizing-sidebar");
    this.#sidebarResizeMoveListener = (moveEvent) => {
      const nextWidth = Math.round(Math.max(120, Math.min(600, startWidth + moveEvent.clientX - startX)));
      if (nextWidth === this.sidebarWidth)
        return;
      this.sidebarWidth = nextWidth;
      this.constructor.LAST_STATE.sidebarWidth = nextWidth;
      this._applySidebarWidth();
      const width = this.calculateBrowserWidth(this.layout);
      this.setPosition({ width });
      this.element.style.setProperty("--shm-browser-width", `${width}px`);
    };
    this.#sidebarResizeUpListener = async () => {
      document.removeEventListener("pointermove", this.#sidebarResizeMoveListener);
      document.removeEventListener("pointerup", this.#sidebarResizeUpListener);
      this.#sidebarResizeMoveListener = null;
      this.#sidebarResizeUpListener = null;
      this.element?.classList.remove("resizing-sidebar");
      await this._persistRememberedState();
    };
    document.addEventListener("pointermove", this.#sidebarResizeMoveListener);
    document.addEventListener("pointerup", this.#sidebarResizeUpListener, { once: true });
  }
  _stopSidebarResize() {
    if (this.#sidebarResizeMoveListener)
      document.removeEventListener("pointermove", this.#sidebarResizeMoveListener);
    if (this.#sidebarResizeUpListener)
      document.removeEventListener("pointerup", this.#sidebarResizeUpListener);
    this.#sidebarResizeMoveListener = null;
    this.#sidebarResizeUpListener = null;
    this.element?.classList.remove("resizing-sidebar");
  }
  get canCreateFolder() {
    if (["worlds", "systems", "modules"].includes(this.target))
      return false;
    for (const [pkg, path] of [
      [game.world, "worlds/"],
      [game.system, "systems/"]
    ]) {
      if (pkg && this.target.startsWith(path)) {
        const [, id] = this.target.split("/");
        if (id !== pkg.id)
          return false;
      }
    }
    if (this.target.startsWith("systems/") || this.target.startsWith("modules/")) {
      const [type, id] = this.target.split("/");
      const pkg = type === "systems" ? game.system ?? game.systems?.get(id) : game.modules.get(id);
      if (!pkg?.flags.canUpload)
        return false;
    }
    return game.user?.can("FILES_UPLOAD") !== false;
  }
  get canUpload() {
    if (!this.canCreateFolder)
      return false;
    return this.target !== "";
  }
  async browse(target) {
    const options = { extensions: this.constructor.MEDIA_EXTENSIONS };
    const result = await FilePicker.browse("data", target, options).catch((error) => {
      ui.notifications.warn(error);
      return FilePicker.browse("data", "", options);
    });
    return this.#updateNode(result);
  }
  #updateNode(result) {
    const lang = game.i18n.lang;
    const getName = (p) => decodeURIComponent(p.slice(p.lastIndexOf("/") + 1)) || "root";
    const node = this.nodes.get(result.target) ?? {
      path: result.target,
      name: getName(result.target),
      depth: result.target.split("/").length - 1,
      expanded: false,
      children: null,
      files: null
    };
    const files = new Array(result.files.length);
    for (let i = 0;i < result.files.length; i++) {
      const file = result.files[i];
      files[i] = {
        name: getName(file),
        url: file,
        isVideo: game.modules.shareMedia.utils.isVideo(file)
      };
    }
    files.sort((a, b) => a.name.localeCompare(b.name, lang));
    node.files = files;
    const children = new Array(result.dirs.length);
    for (let i = 0;i < result.dirs.length; i++) {
      const dir = result.dirs[i];
      let child = this.nodes.get(dir);
      if (!child) {
        child = {
          path: dir,
          name: getName(dir),
          depth: dir.split("/").length - 1,
          expanded: false,
          children: null,
          files: null
        };
        this.nodes.set(dir, child);
      }
      children[i] = child;
    }
    children.sort((a, b) => a.name.localeCompare(b.name, lang));
    node.children = children;
    this.nodes.set(result.target, node);
    return node;
  }
  _getSidebarRoots() {
    const roots = this.nodes.get("")?.children ?? [];
    const prepare = (node, filtered = false) => {
      const selected = this.selectedFolders.has(node.path);
      const children = (node.children ?? []).map((child) => prepare(child, filtered)).filter(Boolean);
      if (filtered && !selected && !children.length)
        return null;
      return {
        ...node,
        selected,
        filterContext: filtered && !selected,
        expanded: filtered ? children.length > 0 || node.expanded : node.expanded,
        children
      };
    };
    return roots.map((node) => prepare(node, this.folderFilterActive)).filter(Boolean);
  }
  static openFromSceneControl() {
    const activeLayerName = game.canvas?.activeLayer?.options?.name ?? game.canvas?.activeLayer?.name ?? null;
    if (activeLayerName && activeLayerName !== "shm-media-layer")
      this._returnSceneControl = activeLayerName;
    this._openedFromSceneControl = true;
    game.canvas?.["shm-media-layer"]?.activate();
    const browser = this._instance ?? new this();
    return browser.render({ force: true });
  }
  async toggleDir(path) {
    const node = this.nodes.get(path);
    if (path === this.target) {
      node.expanded = !node.expanded;
      return this.render({ parts: ["sidebar"] });
    }
    if (this.target && !this.target.startsWith(`${path}/`)) {
      const parentPath = path.split("/").slice(0, -1).join("/");
      const parentNode = this.nodes.get(parentPath);
      for (const child of parentNode.children) {
        if (child.expanded)
          child.expanded = false;
      }
    }
    if (this.target && !this.target.startsWith(path.split("/").at(0))) {
      const targetRootNode = this.nodes.get(this.target.split("/").at(0));
      targetRootNode.expanded = false;
    }
    if (node?.files === null)
      await this.browse(path);
    if (!node)
      return ui.notifications.warn(`Error: Directory ${path} does not exist or is not accessible in this storage location`);
    node.expanded = true;
    this.target = path;
    this.constructor.LAST_STATE.target = path;
    return this.render(["sidebar", "body"]);
  }
  async _prepareContext(options) {
    if (options.isFirstRender) {
      await this.browse("");
      if (this.target) {
        const segments = this.target.split("/");
        let toPath = "";
        for (const segment of segments) {
          toPath = toPath ? `${toPath}/${segment}` : segment;
          const node = await this.browse(toPath);
          if (node)
            node.expanded = true;
        }
      }
    }
    const favoritePaths = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserFavorites);
    const favorites = Object.fromEntries(Object.entries(favoritePaths).map(([key, value]) => {
      return [key, { ...value, path: value.path.replace(/\/$/, "") }];
    }));
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      canGoBack: this.target !== "",
      canCreateFolder: this.canCreateFolder,
      canUpload: this.canUpload,
      favorites,
      roots: this._getSidebarRoots(),
      target: this.target,
      files: this.nodes.get(this.target).files,
      displayNames: this.displayNames,
      folderFilterActive: this.folderFilterActive,
      selectedFolderCount: this.selectedFolders.size,
      layout: this.layout,
      layouts: this.layouts
    };
  }
  _attachFrameListeners() {
    super._attachFrameListeners();
    this.#favoritesListener = (event) => {
      if (!this.element.querySelector(".favorites-wrapper").contains(event.target)) {
        this.element.querySelector(".favorites-list").classList.remove("open");
      }
    };
    document.addEventListener("click", this.#favoritesListener);
    new DragDrop({
      dropSelector: ".window-content",
      callbacks: {
        dragenter: this.#onDragEnter.bind(this),
        dragleave: this.#onDragLeave.bind(this),
        drop: this.#onDrop.bind(this)
      }
    }).bind(this.element);
  }
  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    if (!Number.isFinite(this.sidebarWidth)) {
      const raw = getComputedStyle(this.element).getPropertyValue("--shm-sidebar-width").trim();
      const fontSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("font-size"));
      this.sidebarWidth = raw.endsWith("rem") ? parseFloat(raw) * fontSize : parseFloat(raw);
      if (!Number.isFinite(this.sidebarWidth))
        this.sidebarWidth = 192;
      this.constructor.LAST_STATE.sidebarWidth = this.sidebarWidth;
    }
    this._applySidebarWidth();
    if (this.constructor.LAST_STATE.position)
      this.setPosition(this.constructor.LAST_STATE.position);
    else
      this.setPosition({ width: this.calculateBrowserWidth() });
    this.element.classList.toggle("collapsed", !this.sidebarExpanded);
    const width = this.calculateBrowserWidth(this.layout);
    this.setPosition({ width });
    this.element.style.setProperty("--shm-browser-width", `${width}px`);
    this._initializeSidebarResizer();
  }
  async _onRender(context, options) {
    await super._onRender(context, options);
    this.#search.bind(this.element);
    if (options.parts.includes("header")) {
      this.element.querySelector("select").addEventListener("change", MediaBrowser.#onChangeLayout.bind(this));
    }
  }
  async _preClose(options) {
    await super._preClose(options);
    const { top, left, height } = this.position;
    this.constructor.LAST_STATE.position = {
      top,
      left,
      width: this.calculateBrowserWidth(this.layout),
      height
    };
    await this._persistRememberedState();
  }
  _onClose(options) {
    super._onClose(options);
    this._stopSidebarResize();
    document.removeEventListener("click", this.#favoritesListener);
    this.#favoritesListener = null;
    this.nodes.clear();
    if (MediaBrowser._instance === this)
      MediaBrowser._instance = null;
    if (MediaBrowser._openedFromSceneControl) {
      MediaBrowser._openedFromSceneControl = false;
      const controls = ui.controls;
      const fallback = MediaBrowser._returnSceneControl;
      MediaBrowser._returnSceneControl = null;
      if (controls?.control?.name === "shm-media-layer" && fallback && controls.controls?.[fallback])
        void controls.activate({ control: fallback });
    }
  }
  _tearDown(options) {
    super._tearDown(options);
    this.#search.unbind();
  }
  static async#onBackTraverse(_event, _target) {
    const path = this.target.replace(/\/$/, "").split("/").slice(0, -1).join("/");
    await await this.toggleDir(path);
  }
  static async#onToggleSidebar(_event, _target) {
    const button = this.element.querySelector(".collapse-toggle");
    this.sidebarExpanded = !this.sidebarExpanded;
    this.constructor.LAST_STATE.sidebarExpanded = this.sidebarExpanded;
    const width = this.calculateBrowserWidth(this.layout);
    this.setPosition({ width });
    this.element.style.setProperty("--shm-browser-width", `${width}px`);
    this.element.classList.toggle("collapsed", !this.sidebarExpanded);
    button.dataset.tooltip = this.sidebarExpanded ? "Collapse" : "Expand";
    button.classList.toggle(CONFIG.shareMedia.CONST.ICONS.collapseOff, !this.sidebarExpanded);
    button.classList.toggle(CONFIG.shareMedia.CONST.ICONS.collapseOn, this.sidebarExpanded);
    game.tooltip.activate(button);
    await this._persistRememberedState();
  }
  static async#onToggleDir(_event, target) {
    const path = target.dataset.path;
    return this.toggleDir(path);
  }
  static async#onToggleFolderSelection(_event, target) {
    const path = target.dataset.path;
    if (!path)
      return;
    if (target.checked)
      this.selectedFolders.add(path);
    else
      this.selectedFolders.delete(path);
    this.constructor.LAST_STATE.selectedFolders = [...this.selectedFolders];
    await this.render({ parts: ["sidebar"] });
    await this._persistRememberedState();
  }
  static async#onToggleFolderFilter(_event, target) {
    this.folderFilterActive = !this.folderFilterActive;
    this.constructor.LAST_STATE.folderFilterActive = this.folderFilterActive;
    target.classList.toggle("active", this.folderFilterActive);
    target.setAttribute("aria-pressed", String(this.folderFilterActive));
    await this.render({ parts: ["sidebar"] });
    await this._persistRememberedState();
  }
  static async#onCreateDirectory(_event, _target) {
    const labelText = _loc("FILES.DirectoryName.Label");
    const placeholder = _loc("FILES.DirectoryName.Placeholder");
    const content = `
      <div class="form-group">
        <label for="create-directory-name">${labelText}</label>
        <div class="form-fields">
          <input id="create-directory-name" type="text" name="dirname" placeholder="${escapeHTML(placeholder)}" required autofocus>
        </div>
      </div>
    `;
    return DialogV22.confirm({
      id: "create-directory",
      window: {
        title: "FILES.CreateSubfolder",
        icon: `fa ${CONFIG.shareMedia.CONST.ICONS.folderCreate}`
      },
      content,
      yes: {
        label: "CONTROLS.CommonCreate",
        default: true,
        callback: async (event) => {
          const dirname = event.currentTarget.querySelector("input").value?.trim() || placeholder;
          const path = [this.target, dirname].filterJoin("/");
          const encodedPath = [this.target, encodeURIComponent(dirname)].filterJoin("/");
          try {
            await FilePicker.createDirectory("data", path);
            await this.browse(this.target);
            await this.toggleDir(encodedPath);
          } catch (err) {
            ui.notifications.error(err.message);
          }
        }
      },
      no: { label: "COMMON.Cancel" }
    });
  }
  static async#onToggleNames(_event, _target) {
    this.displayNames = !this.displayNames;
    this.constructor.LAST_STATE.displayNames = this.displayNames;
    await this.render({ parts: ["header", "body"] });
    await this._persistRememberedState();
  }
  static async#onToggleFavorites(_event, _target) {
    this.element.querySelector(".favorites-list").classList.toggle("open");
  }
  static async#onGoToFavorite(_event, target) {
    const path = target.dataset.path ?? this.target;
    if (this.target === path) {
      MediaBrowser.#onToggleFavorites.call(this);
      return;
    }
    const segments = path.split("/");
    let toPath = "";
    for (const segment of segments) {
      toPath = toPath ? `${toPath}/${segment}` : segment;
      let node = this.nodes.get(toPath);
      if (node?.files === null)
        node = await this.browse(toPath);
      if (node)
        node.expanded = true;
    }
    await this.toggleDir(path);
  }
  static async#onSetFavorite(_event, target) {
    const source = "data";
    const path = `${target.dataset.path || this.target}/`.replace(/\/+$/, "/");
    const favoritePaths = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserFavorites);
    const favorites = deepClone(favoritePaths);
    if (`${source}-${path}` in favorites) {
      ui.notifications.info("FILES.AlreadyFavorited", { format: { path } });
      return;
    }
    const label = path === "/" ? "root" : path.split("/").at(-2);
    favorites[`${source}-${path}`] = { source, path, label };
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserFavorites, favorites);
    await this.render({ parts: ["header"] });
  }
  static async#onRemoveFavorite(_event, target) {
    const source = "data";
    let path = target.dataset.path || this.target;
    path = path.endsWith("/") ? path : `${path}/`;
    const favoritePaths = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserFavorites);
    const favorites = deepClone(favoritePaths);
    delete favorites[`${source}-${path}`];
    await game.modules.shareMedia.settings.set(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaBrowserFavorites, favorites);
    await this.render({ parts: ["header"] });
  }
  static async#onChangeLayout(event) {
    const target = event.target;
    const value = this.layouts[target.value];
    if (!value)
      return;
    const width = this.calculateBrowserWidth(value);
    this.setPosition({ width });
    this.element.style.setProperty("--shm-browser-width", `${width}px`);
    this.layout = value;
    this.constructor.LAST_STATE.layout = value;
    await this._persistRememberedState();
  }
  static async#onShowMedia(_event, target) {
    const { url } = target.dataset ?? {};
    if (!url)
      return;
    const mode = CONFIG.shareMedia.CONST.LAYERS_MODES.popout;
    const settings2 = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings);
    const optionsSettings = game.modules.shareMedia.utils.getMediaSettings(url, mode, settings2);
    const layer = new game.modules.shareMedia.layers[mode]({
      src: url,
      ...optionsSettings
    });
    await layer.render({ force: true });
  }
  _onSearchFilter(_event, _query, rgx, html) {
    const mediaList = html.querySelector(".media-list");
    if (!mediaList)
      return;
    mediaList.classList.add("filtering");
    for (const item of mediaList.querySelectorAll(".media-item")) {
      const match = SearchFilter.testQuery(rgx, item.dataset.name);
      item.style.display = !match ? "none" : "";
    }
    mediaList.classList.remove("filtering");
  }
  #onDragEnter(_event) {
    if (!this.canUpload)
      return;
    if (++this.#dragCounter !== 1)
      return;
    this.element.classList.add("drag-over");
  }
  #onDragLeave(_event) {
    if (!this.canUpload)
      return;
    if (--this.#dragCounter !== 0)
      return;
    this.element.classList.remove("drag-over");
  }
  async#onDrop(event) {
    if (!this.canUpload)
      return;
    this.#dragCounter = 0;
    this.element.classList.remove("drag-over");
    const files = [...event.dataTransfer.files || []];
    if (!files.length)
      return;
    const validFiles = files.map((file) => {
      const name = file.name.toLowerCase();
      try {
        this.#validateExtension(name);
        const shouldConvert = /^(image\/png|image\/jpe?g|image\/bmp|image\/tiff)$/i.test(file.type);
        return { file, shouldConvert };
      } catch (err) {
        ui.notifications.error(err, { console: true });
        return null;
      }
    }).filter(Boolean);
    if (!validFiles.length)
      return;
    const hasConvertible = validFiles.some((file) => file.shouldConvert);
    let quality = 90;
    if (hasConvertible) {
      try {
        quality = await DialogV22.prompt({
          window: {
            title: "share-media.ui.browser.convert.label",
            icon: `fa ${CONFIG.shareMedia.CONST.ICONS.convertFile}`
          },
          content: `
            <span>${_loc("share-media.ui.browser.convert.description")}</span>
            <div class="form-fields">
              <range-picker name="quality" value="90" min="10" max="100" step="5">
                <input type="range" min="10" max="100" step="5">
                <input type="number" min="10" max="100" step="5">
              </range-picker>
            </div>
          `,
          ok: {
            label: "share-media.base.validate",
            callback: (_event, button, _dialog) => button.form.elements.quality.valueAsNumber
          }
        });
      } catch {
        return;
      }
      if (!quality)
        return;
    }
    const processFile = async ({ file, shouldConvert }) => {
      const uploadFile = shouldConvert ? await this.#convertImageToWebp(file, quality) : file;
      return FilePicker.upload("data", decodeURIComponent(this.target), uploadFile);
    };
    const batchSize = 3;
    for (let i = 0;i < validFiles.length; i += batchSize) {
      const batch = validFiles.slice(i, i + batchSize);
      await Promise.allSettled(batch.map((file) => processFile(file)));
    }
    await this.browse(this.target);
    await this.render({ parts: ["body"] });
  }
  #validateExtension(name) {
    const ext = `.${name.split(".").pop()}`;
    const allowedExtensions = Array.from(this.constructor.MEDIA_EXTENSIONS);
    if (!allowedExtensions.includes(ext)) {
      const msg = _loc("FILES.ErrorDisallowedExtension", {
        name,
        ext,
        allowed: allowedExtensions.join(" ")
      });
      throw new Error(msg);
    }
  }
  async#convertImageToWebp(file, quality = 90) {
    const bitmap = await createImageBitmap(file);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, 0);
    const blob = await canvas.convertToBlob({
      type: "image/webp",
      quality: quality / 100
    });
    bitmap.close?.();
    const webpName = file.name.replace(/\.[^.]+$/, "") + ".webp";
    return new File([blob], webpName, { type: "image/webp" });
  }
  calculateBrowserWidth(columns = 2) {
    const scrollbarWidth = this.getScrollbarWidth();
    const fontSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("font-size"));
    const styles = getComputedStyle(this.element);
    const getValue = (styles2, property) => {
      return parseFloat(styles2.getPropertyValue(property)) * fontSize;
    };
    const sidebarExpandedWidth = Number.isFinite(this.sidebarWidth) ? this.sidebarWidth : getValue(styles, "--shm-sidebar-width");
    const bodyColumnWidth = getValue(styles, "--shm-body-col-min");
    const bodyGapWidth = getValue(styles, "--shm-body-gap");
    return (this.sidebarExpanded ? sidebarExpandedWidth : 0) + bodyGapWidth + columns * bodyColumnWidth + (columns - 1) * bodyGapWidth + scrollbarWidth + 2;
  }
  getScrollbarWidth() {
    if (this.constructor.SCROLLBAR_WIDTH)
      return this.constructor.SCROLLBAR_WIDTH;
    const outer = document.createElement("div");
    outer.style.cssText = `
      visibility: hidden;
      overflow: scroll;
      position: absolute;
      top: -9999px;
    `;
    document.body.appendChild(outer);
    const inner = document.createElement("div");
    outer.appendChild(inner);
    const scrollbarWidth = outer.offsetWidth - inner.offsetWidth;
    outer.remove();
    this.constructor.SCROLLBAR_WIDTH = scrollbarWidth;
    return scrollbarWidth;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.ui.MediaBrowser;
    if (!isSubclass4(Class, MediaBrowser)) {
      console.warn("Configured MediaBrowser override must be a subclass of MediaBrowser.");
      Class = MediaBrowser;
    }
    return Class;
  }
}

// scripts/ui/_module.mjs
var registerMediaSidebar = async () => {
  const mediaSidebarSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings);
  const blacklistSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings);
  const { Collection: Collection3 } = foundry.utils;
  game["shm-media-collection"] = new Collection3(Object.entries(game.settings.get("totm", CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaHistory)));
  if (mediaSidebarSettings.enabled && !blacklistSettings.includes(game.userId)) {
    CONFIG.ui.sidebar.TABS = Object.entries(CONFIG.ui.sidebar.TABS).reduce((acc, [tabName, obj]) => {
      if (tabName === "settings") {
        acc["shm-media-sidebar"] = {
          icon: `fa ${CONFIG.shareMedia.CONST.ICONS.sidebar}`,
          tooltip: "share-media.ui.sidebar.label",
          gmOnly: mediaSidebarSettings.gmOnly
        };
      }
      acc[tabName] = obj;
      return acc;
    }, {});
  }
  CONFIG.ui["shm-media-sidebar"] = CONFIG.shareMedia.ui.MediaSidebar.implementation;
};

// scripts/canvas/_module.mjs
var exports__module4 = {};
__export(exports__module4, {
  registerTileConfiguration: () => registerTileConfiguration,
  registerRegionBehaviors: () => registerRegionBehaviors,
  registerMediaLayer: () => registerMediaLayer,
  apps: () => exports__module3,
  TileSprite: () => TileSprite,
  ShareRegionBehaviorType: () => ShareRegionBehaviorType,
  RegionSprite: () => RegionSprite,
  MediaSprite: () => MediaSprite,
  MediaLayer: () => MediaLayer
});

// scripts/canvas/media-layer.mjs
var { InteractionLayer } = foundry.canvas.layers;
var { DialogV2: DialogV23 } = foundry.applications.api;
var { isSubclass: isSubclass5, fromUuid, mergeObject: mergeObject2 } = foundry.utils;

class MediaLayer extends InteractionLayer {
  constructor() {
    super();
    this._activateHooks();
  }
  sprites = new Map;
  placeables = [];
  static get layerOptions() {
    return mergeObject2(super.layerOptions, {
      name: "shm-media-layer",
      zIndex: 100
    });
  }
  static documentName = "Token";
  static MEDIA_TILE_ENABLED = "enabled";
  static SORT_FLAG_KEY = "sort";
  static MEDIA_FLAG_KEY = "media";
  async _draw(options) {
    super._draw(options);
    this.objects = this.addChild(new PIXI.Container);
    this.objects.sortableChildren = true;
    for (const region of game.canvas.regions.placeables) {
      const flag = region.document.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
      if (flag)
        await this.addSprite({ targetArea: region.document.uuid, ...flag });
    }
    for (const tile of game.canvas.tiles.placeables) {
      const flag = tile.document.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
      if (flag)
        await this.addSprite({ targetArea: tile.document.uuid, ...flag });
    }
  }
  static prepareSceneControls() {
    return {
      name: "shm-media-layer",
      title: "share-media.ui.browser.label",
      layer: "shm-media-layer",
      icon: `fa ${CONFIG.shareMedia.CONST.ICONS.mediaLayer}`,
      visible: game.user.isGM,
      onChange: (_event, active) => {
        if (active)
          MediaBrowser.openFromSceneControl();
      },
      tools: {}
    };
  }
  _onClickLeft(_event) {
    if (game.settings.get("core", "leftClickRelease") && !game.modules.shareMedia.canvas.mediaSprite.hovered && game.modules.shareMedia.canvas.mediaSprite.controlled)
      game.modules.shareMedia.canvas.mediaSprite.controlled.release();
  }
  _onDragLeftDrop(_event) {
    if (game.modules.shareMedia.canvas.mediaSprite.controlled)
      game.modules.shareMedia.canvas.mediaSprite.controlled.release();
  }
  _deactivate() {
    if (game.modules.shareMedia.canvas.mediaSprite.controlled)
      game.modules.shareMedia.canvas.mediaSprite.controlled.release();
  }
  async _tearDown(options) {
    for (const sprite of this.sprites.values()) {
      sprite.destroy();
    }
    this.sprites.clear();
    return super._tearDown(options);
  }
  async addSprite(options) {
    const { src = null, targetArea = null, ...additionalOptions } = options;
    const area = await fromUuid(targetArea);
    if (!area || area.parent.id !== game.canvas?.scene?.id)
      return;
    if (this.sprites.has(targetArea))
      await this.deleteSprite(area.uuid);
    if (area.levels.size && !area.levels.has(game.canvas.level.id))
      return;
    const spriteClass = this._getSpriteClass(area);
    if (!spriteClass)
      return;
    const sprite = new spriteClass(src, area, additionalOptions);
    await sprite.initialize();
    sprite.addToCanvas();
    this.sprites.set(area.uuid, sprite);
    Hooks.callAll("shareMedia.renderSceneSprite", sprite, area);
    return sprite;
  }
  _getSpriteClass(area) {
    switch (area.documentName) {
      case CONFIG.Region.documentClass.documentName:
        if (!area.shapes.length || !area.behaviors.some((behavior) => behavior.type === CONFIG.shareMedia.canvas.ShareRegionBehaviorType.type && !behavior.disabled))
          return;
        return game.modules.shareMedia.canvas.regionSprite;
      case CONFIG.Tile.documentClass.documentName:
        if (!area.getFlag("totm", this.constructor.MEDIA_TILE_ENABLED))
          return;
        return game.modules.shareMedia.canvas.tileSprite;
    }
  }
  async deleteSprite(targetArea, { unsetFlag = false } = {}) {
    const sprite = this.sprites.get(targetArea);
    if (!sprite)
      return;
    sprite.destroy();
    this.sprites.delete(targetArea);
    if (unsetFlag && game.user.isGM) {
      const area = await fromUuid(targetArea);
      if (!area)
        return;
      await area.unsetFlag("totm", this.constructor.MEDIA_FLAG_KEY);
      Hooks.callAll("shareMedia.deleteSceneSprite", area);
    }
  }
  async deleteAllSprites() {
    return DialogV23.confirm({
      window: { title: "CONTROLS.ClearAll" },
      content: `<p>${_loc("CONTROLS.ClearAllHint", { type: _loc("share-media.canvas.layer.control.type") })}</p>`,
      yes: {
        callback: async () => {
          let deleted = 0;
          for (const region of game.canvas.regions.placeables) {
            const flag = region.document.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
            if (flag) {
              await this.deleteSprite(region.document.uuid, { unsetFlag: true });
              deleted++;
            }
          }
          for (const tile of game.canvas.tiles.placeables) {
            const flag = tile.document.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
            if (flag) {
              await this.deleteSprite(tile.document.uuid, { unsetFlag: true });
              deleted++;
            }
          }
          ui.notifications.info("CONTROLS.DeletedObjects", {
            format: { count: deleted, type: _loc("share-media.canvas.layer.control.type") }
          });
        }
      }
    });
  }
  async createAreaMediaData(targetArea, data) {
    const area = await fromUuid(targetArea);
    if (!area)
      return null;
    const updates = { [`flags.totm.${this.constructor.MEDIA_FLAG_KEY}`]: data };
    if (!area.getFlag("totm", this.constructor.SORT_FLAG_KEY)) {
      let sort = 0;
      for (const area2 of game.modules.shareMedia.utils.getAvailableAreas()) {
        sort = Math.max(sort, (area2.getFlag("totm", this.constructor.SORT_FLAG_KEY) ?? 0) + 1);
      }
      updates[`flags.totm.${this.constructor.SORT_FLAG_KEY}`] = sort;
    }
    return await area.update(updates, { diff: false });
  }
  async sendToBackOrBringToFront(targetArea, front) {
    const area = await fromUuid(targetArea);
    if (!area)
      return;
    let target = front ? -Infinity : Infinity;
    for (const document2 of game.modules.shareMedia.utils.getAvailableAreas()) {
      if (document2.uuid === targetArea)
        continue;
      const flag = document2.getFlag("totm", this.constructor.SORT_FLAG_KEY);
      if (flag === undefined)
        continue;
      target = (front ? Math.max : Math.min)(target, flag);
    }
    if (!Number.isFinite(target))
      return false;
    const currentSort = area.getFlag("totm", this.constructor.SORT_FLAG_KEY);
    if (front ? currentSort > target : currentSort < target)
      return false;
    target += front ? 1 : -1;
    await area.setFlag("totm", this.constructor.SORT_FLAG_KEY, target);
    return true;
  }
  _activateHooks() {
    Hooks.on("updateRegion", this.#onUpdateArea.bind(this));
    Hooks.on("updateTile", this.#onUpdateArea.bind(this));
    Hooks.on("deleteRegion", this.#onDeleteArea.bind(this));
    Hooks.on("deleteTile", this.#onDeleteArea.bind(this));
    Hooks.on("createRegionBehavior", this.#onCreateRegionBehavior.bind(this));
    Hooks.on("updateRegionBehavior", this.#onUpdateRegionBehavior.bind(this));
    Hooks.on("deleteRegionBehavior", this.#onDeleteRegionBehavior.bind(this));
  }
  #onUpdateArea(document2, _changed, _options, _userId) {
    const flag = document2.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
    if (flag)
      this.addSprite({ targetArea: document2.uuid, ...flag });
    else
      this.deleteSprite(document2.uuid);
  }
  #onDeleteArea(document2, _options, _userId) {
    this.deleteSprite(document2.uuid);
  }
  #onCreateRegionBehavior(document2, _options, _userId) {
    if (document2.type !== CONFIG.shareMedia.canvas.ShareRegionBehaviorType.type)
      return;
    document2 = document2.parent;
    const flag = document2.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
    if (flag)
      this.addSprite({ targetArea: document2.uuid, ...flag });
  }
  #onUpdateRegionBehavior(document2, _changed, _options, _userId) {
    if (document2.type !== CONFIG.shareMedia.canvas.ShareRegionBehaviorType.type)
      return;
    document2 = document2.parent;
    const flag = document2.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
    if (flag)
      this.addSprite({ targetArea: document2.uuid, ...flag });
  }
  #onDeleteRegionBehavior(document2, _options, _userId) {
    if (document2.type !== CONFIG.shareMedia.canvas.ShareRegionBehaviorType.type)
      return;
    document2 = document2.parent;
    const flag = document2.getFlag("totm", this.constructor.MEDIA_FLAG_KEY);
    if (flag)
      this.addSprite({ targetArea: document2.uuid, ...flag });
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.MediaLayer;
    if (!isSubclass5(Class, MediaLayer)) {
      console.warn("Configured MediaLayer override must be a subclass of MediaLayer.");
      Class = MediaLayer;
    }
    return Class;
  }
}
// scripts/canvas/media-sprite.mjs
var { PrimarySpriteMesh } = foundry.canvas.primary;
var { MouseInteractionManager } = foundry.canvas.interaction;
var { loadTexture, borders } = foundry.canvas;
var { isSubclass: isSubclass6 } = foundry.utils;

class MediaSprite {
  constructor(src, area, options) {
    if (!src || !area)
      throw new Error('You must pass a valid "src" and "area document uuid" to instantiate the class "SpriteMesh".');
    this.src = src;
    this.area = area;
    Object.assign(this.options, options);
  }
  src = null;
  cachedSrc = null;
  area = null;
  options = {
    loop: false,
    mute: false
  };
  static SORT_LAYER = 250;
  static #textureRefCount = new Map;
  static hovered = null;
  static controlled = null;
  static lastControlled = null;
  static hud = null;
  _mesh = null;
  _mask = null;
  _frame = null;
  _border = null;
  #videoEndedHandler = null;
  #mouseInteractionManager = null;
  get fitMode() {
    if (!this.options.optionName)
      return "contain";
    return this.options.optionValue === CONFIG.shareMedia.CONST.LAYERS_OPTIONS.displayFit.value ? "contain" : "cover";
  }
  get hovered() {
    return MediaSprite.hovered;
  }
  set hovered(value) {
    if (!(value instanceof this.constructor) && value !== null)
      throw new Error('Wrong type passed to hovered "MediaSprite"');
    MediaSprite.hovered = value;
  }
  get controlled() {
    return MediaSprite.controlled;
  }
  set controlled(value) {
    if (!(value instanceof this.constructor) && value !== null)
      throw new Error('Wrong type passed to controlled "MediaSprite"');
    MediaSprite.controlled = value;
  }
  get isControlled() {
    return MediaSprite.controlled === this;
  }
  get hud() {
    if (!MediaSprite.hud)
      MediaSprite.hud = new game.modules.shareMedia.canvas.apps.hud;
    return MediaSprite.hud;
  }
  async initialize() {
    await this.#createMesh();
    this.#createMask();
    this.#createFrame();
    this.#createBorder();
    this.#createInteractionManager();
    return this;
  }
  async#createMesh() {
    this.cachedSrc = `${this.src}?share-media-texture`;
    const texture = await loadTexture(this.cachedSrc);
    if (!texture)
      throw new Error(`Failed to load texture from ${this.src}`);
    MediaSprite.#incrementTextureRef(this.cachedSrc);
    this._mesh = new PrimarySpriteMesh(texture);
    this._createMesh();
    this._mesh.sortLayer = MediaSprite.SORT_LAYER;
    this._mesh.sort = this.area.getFlag("totm", game.canvas["shm-media-layer"].constructor.SORT_FLAG_KEY) ?? 1;
  }
  _createMesh() {
    throw new Error("_createMesh must be implemented by subclass");
  }
  #createMask() {
    this._mask = new PIXI.Graphics;
    this._mask.beginFill(16777215, 1);
    (this.area.polygonTree ?? this.area.shape.polygonTree).drawShape(this._mask);
    this._mask.endFill();
    this._mesh.mask = this._mask;
  }
  #createFrame() {
    this._frame = this._mask.clone();
    this._frame.position.copyFrom(this._mask.position);
    this._frame.pivot.copyFrom(this._mask.pivot);
    this._frame.rotation = this._mask.rotation;
    this._frame.alpha = 0;
    this._frame.cursor = "pointer";
  }
  #createBorder() {
    this._border = new PIXI.Graphics;
    this._border.eventMode = "none";
    this._border.visible = false;
    for (const polygon of this.area.polygons ?? this.area.shape.polygons) {
      borders.drawBorder(this._border, polygon, { clear: false });
    }
  }
  #createInteractionManager() {
    const permissions = {
      hoverIn: () => game.user.isGM,
      hoverOut: () => game.user.isGM,
      clickLeft: () => game.user.isGM,
      clickRight: () => game.user.isGM,
      dragStart: () => false,
      dragLeftStart: () => false,
      dragRightStart: () => false
    };
    const callbacks = {
      hoverIn: this._onHoverIn.bind(this),
      hoverOut: this._onHoverOut.bind(this),
      clickLeft: this._onClickLeft.bind(this),
      clickRight: this._onClickRight.bind(this)
    };
    this.#mouseInteractionManager = new MouseInteractionManager(this._frame, game.canvas.stage, permissions, callbacks);
    this.#mouseInteractionManager.activate();
  }
  _onHoverIn(event) {
    if (event.buttons & 3)
      return;
    this.hovered = this;
    if (this.isControlled)
      return;
    this._border.visible = true;
    this._border.tint = CONFIG.Canvas.dispositionColors.INACTIVE;
  }
  _onHoverOut(_event) {
    this.hovered = null;
    if (this.isControlled)
      return;
    this._border.visible = false;
  }
  _onClickLeft(_event) {
    this.control();
  }
  _onClickRight(_event) {
    this.control();
    this.hud.bind(this);
  }
  control() {
    if (this.isControlled)
      return;
    if (!this.isControlled)
      this.controlled?.release();
    this.controlled = this;
    MediaSprite.lastControlled = this.area.uuid;
    this._border.visible = true;
    this._border.tint = CONFIG.Canvas.dispositionColors.CONTROLLED;
  }
  release() {
    if (!this.isControlled)
      return;
    this.controlled = null;
    this.hud.close();
    this._border.visible = false;
  }
  addToCanvas() {
    if (!game.canvas)
      return;
    game.canvas.masks.addChild(this._mask);
    game.canvas.primary.addChild(this._mesh);
    game.canvas["shm-media-layer"].objects.addChild(this._frame);
    game.canvas["shm-media-layer"].objects.addChild(this._border);
    const video = game.video.getVideoSource(this._mesh);
    if (video) {
      if (!this.options.mute)
        game.canvas.primary.videoMeshes.add(this._mesh);
      if (!this.options.loop) {
        this.#videoEndedHandler = () => game.canvas["shm-media-layer"].deleteSprite(this.area.uuid, { unsetFlag: true });
        video.addEventListener("ended", this.#videoEndedHandler);
      }
      game.video.play(video, {
        loop: this.options.loop,
        volume: this.options.mute ? 0 : game.settings.get("core", "globalAmbientVolume")
      });
    }
    if (game.canvas["shm-media-layer"].active) {
      if (MediaSprite.lastControlled === this.area.uuid)
        this.control();
      if (game.modules.shareMedia.canvas.apps.hud.lastSprite === this.area.uuid)
        this.hud.bind(this);
    }
  }
  destroy() {
    if (!game.canvas)
      return;
    if (this.isControlled)
      this.release();
    if (this.hovered)
      this.hovered = null;
    const video = game.video.getVideoSource(this._mesh);
    if (video) {
      if (this.#videoEndedHandler) {
        video.removeEventListener("ended", this.#videoEndedHandler);
        this.#videoEndedHandler = null;
      }
      if (game.canvas.primary.videoMeshes.has(this._mesh))
        game.canvas.primary.videoMeshes.delete(this._mesh);
      game.video.stop(video);
    }
    this.#mouseInteractionManager.cancel();
    if (this._mesh.parent)
      this._mesh.parent.removeChild(this._mesh);
    if (this._mask.parent)
      this._mask.parent.removeChild(this._mask);
    if (this._frame.parent)
      this._frame.parent.removeChild(this._frame);
    if (this._border.parent)
      this._border.parent.removeChild(this._border);
    if (!this._mesh.destroyed)
      this._mesh.destroy();
    if (!this._mask.destroyed)
      this._mask.destroy();
    if (!this._frame.destroyed)
      this._frame.destroy();
    if (!this._border.destroyed)
      this._border.destroy();
    this.area = null;
    this._mesh = null;
    this._mask = null;
    this._frame = null;
    this._border = null;
    this.#mouseInteractionManager = null;
    MediaSprite.#decrementTextureRef(this.cachedSrc);
  }
  static #incrementTextureRef(src) {
    if (!src)
      return;
    const count = MediaSprite.#textureRefCount.get(src) || 0;
    MediaSprite.#textureRefCount.set(src, count + 1);
  }
  static async#decrementTextureRef(src) {
    if (!src)
      return;
    const count = MediaSprite.#textureRefCount.get(src) || 0;
    if (count <= 1) {
      MediaSprite.#textureRefCount.delete(src);
      await PIXI.Assets.unload(src).catch(() => {});
    } else {
      MediaSprite.#textureRefCount.set(src, count - 1);
    }
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.MediaSprite;
    if (!isSubclass6(Class, MediaSprite)) {
      console.warn("Configured MediaSprite override must be a subclass of MediaSprite.");
      Class = MediaSprite;
    }
    return Class;
  }
}
// scripts/canvas/region-sprite.mjs
var { isSubclass: isSubclass7 } = foundry.utils;
var { cone } = foundry.data.BaseShapeData.TYPES;

class RegionSprite extends MediaSprite {
  _createMesh() {
    const {
      bounds: { x, y, width, height },
      shapes: [shape]
    } = this.area;
    this._mesh.anchor.set(0.5);
    this._mesh.rotation = shape.rotation && !(shape instanceof cone) ? Math.toRadians(shape.rotation) : 0;
    this._mesh.resize(width, height, { fit: this.fitMode });
    this._mesh.x = x + width / 2;
    this._mesh.y = y + height / 2;
    this._mesh.elevation = Number.isFinite(this.area.elevation.bottom) ? this.area.elevation.bottom : Number.isFinite(this.area.elevation.top) ? this.area.elevation.top : this.area.elevation.bottom;
    this._mesh.hoverFade = false;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.RegionSprite;
    if (!isSubclass7(Class, RegionSprite)) {
      console.warn("Configured RegionSprite override must be a subclass of RegionSprite.");
      Class = RegionSprite;
    }
    return Class;
  }
}
// scripts/canvas/tile-sprite.mjs
var { isSubclass: isSubclass8 } = foundry.utils;

class TileSprite extends MediaSprite {
  _createMesh() {
    const {
      x,
      y,
      width,
      height,
      texture: { anchorX, anchorY, tint },
      rotation,
      alpha
    } = this.area;
    this._mesh.anchor.set(anchorX, anchorY);
    this._mesh.rotation = Math.toRadians(rotation);
    this._mesh.resize(width, height, { fit: this.fitMode });
    this._mesh.x = x;
    this._mesh.y = y;
    this._mesh.alpha = alpha;
    this._mesh.tint = tint;
    this._mesh.elevation = this.area.elevation;
    this._mesh.occludedAlpha = this.area.occlusion.alpha;
    this._mesh.occlusionMode = CONST.OCCLUSION_MODES.NONE;
    this._mesh.occlusionMode = this.area.occlusion.modes.reduce((modes, mode) => {
      modes |= mode;
      return modes;
    }, CONST.OCCLUSION_MODES.NONE);
    this._mesh.hoverFade = this._mesh.isOccludable;
    this._mesh.restrictsLight = this.area.restrictions.light;
    this._mesh.restrictsWeather = this.area.restrictions.weather;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.TileSprite;
    if (!isSubclass8(Class, TileSprite)) {
      console.warn("Configured TileSprite override must be a subclass of TileSprite.");
      Class = TileSprite;
    }
    return Class;
  }
}
// scripts/canvas/share-region-behavior.mjs
var { RegionBehaviorType } = foundry.data.regionBehaviors;
var { isSubclass: isSubclass9 } = foundry.utils;

class ShareRegionBehaviorType extends RegionBehaviorType {
  static type = "totm.ShareRegion";
  static defineSchema() {
    return {};
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.ShareRegionBehaviorType;
    if (!isSubclass9(Class, ShareRegionBehaviorType)) {
      console.warn("Configured ShareRegionBehaviorType override must be a subclass of ShareRegionBehaviorType.");
      Class = ShareRegionBehaviorType;
    }
    return Class;
  }
}
// scripts/canvas/apps/_module.mjs
var exports__module3 = {};
__export(exports__module3, {
  MediaHUD: () => MediaHUD
});

// scripts/canvas/apps/media-hud.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin8, ApplicationV2: ApplicationV28 } = foundry.applications.api;
var { isSubclass: isSubclass10 } = foundry.utils;

class MediaHUD extends HandlebarsApplicationMixin8(ApplicationV28) {
  static DEFAULT_OPTIONS = {
    id: "shm-media-hud",
    classes: ["placeable-hud"],
    tag: "form",
    window: {
      frame: false,
      positioned: true
    },
    actions: {
      sortMedia: MediaHUD.#onSortMedia,
      clearMedia: MediaHUD.#onClearMedia,
      shareMedia: MediaHUD.#onShareMedia
    },
    position: {}
  };
  static PARTS = {
    hud: { template: "modules/totm/templates/canvas/media-hud.hbs", root: true }
  };
  static lastSprite = null;
  #sprite = null;
  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    const { sprite } = options;
    if (!sprite)
      return;
    this.#sprite = sprite;
    this.constructor.lastSprite = this.#sprite.area.uuid;
  }
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS
    };
  }
  _updatePosition(position) {
    const s = game.canvas.dimensions.uiScale;
    const { x: left, y: top, width, height } = this.#sprite.area.object.bounds;
    Object.assign(position, { left, top, width: width / s, height: height / s });
    position.scale = s;
    return position;
  }
  async _preClose(options) {
    super._preClose(options);
    options.animate = false;
  }
  async _onClose(options) {
    super._onClose(options);
    this.#sprite = null;
  }
  _insertElement(element) {
    const parent = document.getElementById("hud");
    parent.append(element);
  }
  async bind(sprite) {
    await this.render({ force: true, position: true, sprite });
  }
  static async#onSortMedia(_event, _target) {
    const sentToFront = await game.canvas["shm-media-layer"].sendToBackOrBringToFront(this.#sprite.area.uuid, true);
    if (!sentToFront)
      await game.canvas["shm-media-layer"].sendToBackOrBringToFront(this.#sprite.area.uuid, false);
  }
  static #onClearMedia(_event, _target) {
    game.canvas["shm-media-layer"].deleteSprite(this.#sprite.area.uuid, { unsetFlag: true });
  }
  static async#onShareMedia(_event, _target) {
    await new game.modules.shareMedia.shareables.apps.shareSelector({
      src: this.#sprite.src,
      settings: {
        mode: CONFIG.shareMedia.CONST.LAYERS_MODES.scene,
        targetArea: this.#sprite.area.uuid,
        ...this.#sprite.options
      }
    }).render({ force: true });
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.canvas.apps.MediaHUD;
    if (!isSubclass10(Class, MediaHUD)) {
      console.warn("Configured MediaHUD override must be a subclass of MediaHUD.");
      Class = MediaHUD;
    }
    return Class;
  }
}
// scripts/canvas/_module.mjs
var registerRegionBehaviors = () => {
  const config = CONFIG.shareMedia;
  const shareRegionBehaviorType = config.canvas.ShareRegionBehaviorType;
  CONFIG.RegionBehavior.dataModels[shareRegionBehaviorType.type] = shareRegionBehaviorType.implementation;
  CONFIG.RegionBehavior.typeIcons[shareRegionBehaviorType.type] = `far ${config.CONST.ICONS.sceneFit}`;
};
var registerTileConfiguration = () => {
  Hooks.on("renderTileConfig", (application, element, _context, _option) => {
    if (!game.user.isGM)
      return;
    const { MEDIA_TILE_ENABLED } = game.canvas["shm-media-layer"].constructor;
    const enabled = application.document.getFlag("totm", MEDIA_TILE_ENABLED) ?? false;
    const html = `
      <fieldset>
        <legend>${_loc("share-media.canvas.layer.tile.label")}</legend>
        <div class="form-group">
          <label for="flags.totm.${MEDIA_TILE_ENABLED}">${_loc("share-media.canvas.layer.tile.enabled.label")}</label>
          <div class="shm form-fields">
            <input type="checkbox" name="flags.totm.${MEDIA_TILE_ENABLED}" id="flags.totm.${MEDIA_TILE_ENABLED}" ${enabled ? "checked" : ""}>
          </div>
          <p class="hint">${_loc("share-media.canvas.layer.tile.enabled.description")}</p>
        </div>
      </fieldset>
    `;
    const tab = element.querySelector('.tab[data-tab="appearance"]');
    if (!tab)
      return;
    tab.insertAdjacentHTML("beforeend", html);
  });
};
var registerMediaLayer = () => {
  const blacklistSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings);
  if (!blacklistSettings.includes(game.userId)) {
    CONFIG.Canvas.layers["shm-media-layer"] = {
      group: "interface",
      layerClass: CONFIG.shareMedia.canvas.MediaLayer.implementation
    };
  }
};

// scripts/layers/_module.mjs
var exports__module6 = {};
__export(exports__module6, {
  registerChatMessageActions: () => registerChatMessageActions,
  mixins: () => exports__module5,
  SceneLayer: () => SceneLayer,
  PopoutLayer: () => PopoutLayer,
  FullscreenLayer: () => FullscreenLayer,
  ChatLayer: () => ChatLayer
});

// scripts/layers/popout-layer.mjs
var { ImagePopout } = foundry.applications.apps;
var { isSubclass: isSubclass11 } = foundry.utils;
var SHM_MEDIA_FADE_DURATION = 350;
var SHM_MEDIA_BLACK_HALF_DURATION = 350;
var getShmMediaSetting = (key) => game.settings.get("totm", CONFIG.shareMedia.CONST.MODULE_SETTINGS[key]);
var animateShmOpacity = async (element, from, to, duration) => {
  if (!element)
    return;
  const animation = element.animate([{ opacity: from }, { opacity: to }], {
    duration,
    easing: "ease-in-out",
    fill: "forwards"
  });
  await animation.finished.catch((_error) => null);
  element.style.opacity = String(to);
  animation.cancel();
};
var createShmBlackTransitionOverlay = () => {
  const overlay = document.createElement("div");
  overlay.className = "shm-media-transition-black";
  overlay.style.opacity = "0";
  document.body.append(overlay);
  return overlay;
};

class PopoutLayer extends ImagePopout {
  static DEFAULT_OPTIONS = {
    id: "shm-popout-{id}",
    window: {
      contentClasses: ["shm"],
      icon: undefined
    }
  };
  static PARTS = { media: { template: "modules/totm/templates/layers/[layer]-media.hbs" } };
  #initialTransitionPlayed = false;
  #transitionBusy = false;
  #presentation = null;
  _prepareHookContext() {
    return {
      caption: this.options.caption
    };
  }
  _getHeaderControls() {
    return [];
  }
  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    if (getShmMediaSetting("replacePopout"))
      this.element?.classList.add("shm-replace-popout");
    if (getShmMediaSetting("inTransition") !== "none")
      this.element?.classList.add("shm-transition-entering");
  }
  async _postRender(context, options) {
    await super._postRender(context, options);
    this._configureReplacementPopout();
    const headerHeight = this.element.classList.contains("shm-replace-popout") ? 0 : this.getVerticalSize(this.element.querySelector(".window-header"));
    this.setPosition({
      height: this.position.height + headerHeight + this.getVerticalSize(this.element.querySelector(".window-content"), { height: false }) + this.getVerticalSize(this.element.querySelector("figure"), { height: false }) + this.getVerticalSize(this.element.querySelector("figcaption"))
    });
    // Save the original media size before applying synchronized x/y/zoom.
    this.#presentation?.onLayoutReady();
    Hooks.callAll("shareMedia.renderPopout", this, this.mediaElement, this._prepareHookContext());
    if (!this.#initialTransitionPlayed) {
      this.#initialTransitionPlayed = true;
      await this._runInTransition();
    }
  }
  _configureReplacementPopout() {
    this.#presentation ??= new PopoutPresentationController(this);
    this.#presentation.attach(getShmMediaSetting("replacePopout"));
  }
  _onClose(options) {
    super._onClose(options);
    this.#presentation?.destroy();
    this.#presentation = null;
  }
  async _runInTransition() {
    const element = this.element;
    if (!element || this.minimized)
      return;
    const type = getShmMediaSetting("inTransition");
    if (type === "none") {
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "";
      return;
    }
    if (type === "fade") {
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "0";
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(element, 0, 1, SHM_MEDIA_FADE_DURATION);
      element.style.opacity = "";
      return;
    }
    if (type === "fadeThroughBlack") {
      const overlay = createShmBlackTransitionOverlay();
      element.style.opacity = "0";
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(overlay, 0, 1, SHM_MEDIA_BLACK_HALF_DURATION);
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "1";
      await animateShmOpacity(overlay, 1, 0, SHM_MEDIA_BLACK_HALF_DURATION);
      overlay.remove();
      element.style.opacity = "";
      return;
    }
    element.classList.remove("shm-transition-entering");
    element.style.opacity = "";
  }
  async _runOutTransition() {
    const element = this.element;
    const type = getShmMediaSetting("outTransition");
    if (!element || type === "none")
      return null;
    if (type === "fade") {
      const current = parseFloat(getComputedStyle(element).opacity);
      await animateShmOpacity(element, Number.isFinite(current) ? current : 1, 0, SHM_MEDIA_FADE_DURATION);
      return async () => {
        if (this.element)
          this.element.style.opacity = "";
      };
    }
    if (type === "fadeThroughBlack") {
      const overlay = createShmBlackTransitionOverlay();
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(overlay, 0, 1, SHM_MEDIA_BLACK_HALF_DURATION);
      return async () => {
        await animateShmOpacity(overlay, 1, 0, SHM_MEDIA_BLACK_HALF_DURATION);
        overlay.remove();
      };
    }
    return null;
  }
  async close(options = {}) {
    if (this.rendered) this.#presentation?.broadcastClose();
    if (!this.rendered || this.#transitionBusy || options.animate === false)
      return super.close(options);
    this.#transitionBusy = true;
    let cleanup = null;
    try {
      cleanup = await this._runOutTransition();
      return await super.close({ ...options, animate: false });
    } finally {
      await cleanup?.();
      this.#transitionBusy = false;
    }
  }
  async minimize() {
    if (this.minimized || this.#transitionBusy)
      return;
    this.#transitionBusy = true;
    let cleanup = null;
    try {
      cleanup = await this._runOutTransition();
      await super.minimize();
      if (this.element)
        this.element.style.opacity = "";
      if (this.isVideo)
        this.mediaElement.pause();
    } finally {
      await cleanup?.();
      this.#transitionBusy = false;
    }
  }
  async maximize() {
    if (!this.minimized || this.#transitionBusy)
      return;
    this.#transitionBusy = true;
    try {
      if (getShmMediaSetting("inTransition") !== "none")
        this.element?.classList.add("shm-transition-entering");
      await super.maximize();
      this.#presentation?.applyPosition();
      if (this.isVideo)
        await this.mediaElement.play().catch((_error) => null);
      await this._runInTransition();
    } finally {
      this.#transitionBusy = false;
    }
  }
  getVerticalSize(element, {
    height = true,
    paddingTop = true,
    paddingBottom = true,
    marginTop = true,
    marginBottom = true,
    borderTop = true,
    borderBottom = true
  } = {}) {
    if (!element)
      return 0;
    const options = {
      height,
      paddingTop,
      paddingBottom,
      marginTop,
      marginBottom,
      borderTop,
      borderBottom
    };
    const toNum = (value) => parseFloat(value) || 0;
    const style = getComputedStyle(element);
    return Object.entries(options).filter(([_, include]) => include).reduce((total, [prop]) => {
      if (prop === "height")
        return total + element.offsetHeight;
      if (prop.startsWith("border"))
        return total + toNum(style[prop + "Width"]);
      return total + toNum(style[prop]);
    }, 0);
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.layers.PopoutLayer;
    if (!isSubclass11(Class, PopoutLayer)) {
      console.warn("Configured PopoutLayer override must be a subclass of PopoutLayer.");
      Class = PopoutLayer;
    }
    const { MediaMixin, DarknessMixin } = CONFIG.shareMedia.layers.mixins;
    return MediaMixin(DarknessMixin(Class));
  }
}
// scripts/layers/fullscreen-layer.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin9, ApplicationV2: ApplicationV29 } = foundry.applications.api;
var { isSubclass: isSubclass12 } = foundry.utils;
var { queryMany: queryMany2 } = User;

class FullscreenLayer extends HandlebarsApplicationMixin9(ApplicationV29) {
  constructor(options) {
    super(options);
    if (FullscreenLayer._instance?.rendered)
      FullscreenLayer._instance.close({ animate: false });
    FullscreenLayer._instance = this;
  }
  static {
    // During the one-time Share Media -> TOTM migration the legacy module
    // remains active. Do not overwrite its query handler before Foundry
    // reaches init and TOTM decides whether normal runtime should start.
    if (!globalThis.game?.modules?.get?.("share-media")?.active) {
      CONFIG.queries["share-media.closeFullscreen"] = FullscreenLayer.close;
    }
  }
  folded = false;
  #initialTransitionPlayed = false;
  #transitionBusy = false;
  static IMMERSIVE_ZINDEX = 9998;
  static _instance = null;
  static DEFAULT_OPTIONS = {
    tag: "dialog",
    id: "shm-fullscreen",
    classes: ["shm"],
    window: {
      positioned: false,
      frame: false
    },
    actions: {
      dismiss: FullscreenLayer.#onDismiss,
      toggleFolded: FullscreenLayer.#toggleFolded
    },
    caption: "",
    immersive: false,
    controls: false
  };
  static PARTS = {
    actions: { template: "modules/totm/templates/layers/fullscreen-actions.hbs" },
    media: { template: "modules/totm/templates/layers/[layer]-media.hbs" }
  };
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      caption: this.options.caption
    };
  }
  async _preparePartContext(partId, context, _options) {
    switch (partId) {
      case "actions":
        context.icons = CONFIG.shareMedia.CONST.ICONS;
        context.isGM = game.user.isGM;
        context.controls = game.user.isGM || this.options.controls;
        context.folded = this.folded;
        break;
    }
    return context;
  }
  _prepareHookContext() {
    return {
      caption: this.options.caption,
      immersive: this.options.immersive,
      controls: this.options.controls
    };
  }
  static #onDismiss(_event, _target) {
    if (!game.user.isGM)
      return;
    const usersToQuery = game.users.filter((user) => user.active);
    queryMany2(usersToQuery, "share-media.closeFullscreen");
  }
  static async#toggleFolded(_event, _target) {
    await this._toggleFoldedWithTransition();
  }
  static async close() {
    if (!FullscreenLayer._instance?.rendered)
      return;
    await FullscreenLayer._instance.close();
  }
  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    if (this.options.immersive)
      this.element.style.zIndex = String(this.constructor.IMMERSIVE_ZINDEX);
    if (getShmMediaSetting("inTransition") !== "none")
      this.element?.classList.add("shm-transition-entering");
  }
  async _postRender(context, options) {
    await super._postRender(context, options);
    Hooks.callAll("shareMedia.renderFullscreen", this, this.mediaElement, this._prepareHookContext());
    if (!this.#initialTransitionPlayed) {
      this.#initialTransitionPlayed = true;
      await this._runInTransition();
    }
  }
  async _runInTransition() {
    const element = this.element;
    if (!element || this.folded)
      return;
    const type = getShmMediaSetting("inTransition");
    if (type === "none") {
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "";
      return;
    }
    if (type === "fade") {
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "0";
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(element, 0, 1, SHM_MEDIA_FADE_DURATION);
      element.style.opacity = "";
      return;
    }
    if (type === "fadeThroughBlack") {
      const overlay = createShmBlackTransitionOverlay();
      element.style.opacity = "0";
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(overlay, 0, 1, SHM_MEDIA_BLACK_HALF_DURATION);
      element.classList.remove("shm-transition-entering");
      element.style.opacity = "1";
      await animateShmOpacity(overlay, 1, 0, SHM_MEDIA_BLACK_HALF_DURATION);
      overlay.remove();
      element.style.opacity = "";
      return;
    }
    element.classList.remove("shm-transition-entering");
    element.style.opacity = "";
  }
  async _runOutTransition() {
    const element = this.element;
    const type = getShmMediaSetting("outTransition");
    if (!element || type === "none")
      return null;
    if (type === "fade") {
      const current = parseFloat(getComputedStyle(element).opacity);
      await animateShmOpacity(element, Number.isFinite(current) ? current : 1, 0, SHM_MEDIA_FADE_DURATION);
      return async () => {
        if (this.element)
          this.element.style.opacity = "";
      };
    }
    if (type === "fadeThroughBlack") {
      const overlay = createShmBlackTransitionOverlay();
      await game.modules.shareMedia.utils.nextAnimationFrames();
      await animateShmOpacity(overlay, 0, 1, SHM_MEDIA_BLACK_HALF_DURATION);
      return async () => {
        await animateShmOpacity(overlay, 1, 0, SHM_MEDIA_BLACK_HALF_DURATION);
        overlay.remove();
      };
    }
    return null;
  }
  async _toggleFoldedWithTransition() {
    if (this.#transitionBusy)
      return;
    this.#transitionBusy = true;
    let cleanup = null;
    try {
      if (!this.folded) {
        cleanup = await this._runOutTransition();
        this.folded = true;
        if (this.isVideo)
          this.mediaElement.pause();
        this.element.classList.add("folded");
        await this.render({ parts: ["actions"] });
        if (this.element)
          this.element.style.opacity = "";
      } else {
        if (getShmMediaSetting("inTransition") !== "none")
          this.element?.classList.add("shm-transition-entering");
        this.folded = false;
        this.element.classList.remove("folded");
        await this.render({ parts: ["actions"] });
        if (this.isVideo)
          await this.mediaElement.play().catch((_error) => null);
        await this._runInTransition();
      }
    } finally {
      await cleanup?.();
      this.#transitionBusy = false;
    }
  }
  async close(options = {}) {
    if (!this.rendered || this.#transitionBusy || options.animate === false)
      return super.close(options);
    this.#transitionBusy = true;
    let cleanup = null;
    try {
      cleanup = await this._runOutTransition();
      return await super.close({ ...options, animate: false });
    } finally {
      await cleanup?.();
      this.#transitionBusy = false;
    }
  }
  _onClose(options) {
    super._onClose(options);
    if (FullscreenLayer._instance === this)
      FullscreenLayer._instance = null;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.layers.FullscreenLayer;
    if (!isSubclass12(Class, FullscreenLayer)) {
      console.warn("Configured FullscreenLayer override must be a subclass of FullscreenLayer.");
      Class = FullscreenLayer;
    }
    const { MediaMixin, DarknessMixin } = CONFIG.shareMedia.layers.mixins;
    return MediaMixin(DarknessMixin(Class));
  }
}
// scripts/layers/chat-layer.mjs
var { renderTemplate: renderTemplate2 } = foundry.applications.handlebars;
var { isSubclass: isSubclass13 } = foundry.utils;

class ChatLayer {
  constructor(options) {
    if (!options.src || !options.targetUsers)
      throw new Error('You must pass a valid "src" and "array of user ids" to instantiate the class "ChatLayer".');
    this.options = { ...options };
  }
  static MEDIA_FLAG_KEY = "media";
  async render() {
    const isVideo2 = game.modules.shareMedia.utils.isVideo(this.options.src);
    const template = await renderTemplate2("modules/totm/templates/layers/[layer]-media.hbs", {
      icons: CONFIG.shareMedia.CONST.ICONS,
      media: this.options.src,
      clickable: true,
      isVideo: isVideo2,
      ...isVideo2 && { metadata: true },
      ...this.options.caption && { caption: this.options.caption }
    });
    const { src, ...settings2 } = {
      ...this.options,
      mode: CONFIG.shareMedia.CONST.LAYERS_MODES.chat
    };
    return ChatMessage.create({
      content: template,
      whisper: this.#getRecipients(),
      speaker: { alias: game.user.name },
      flags: { totm: { [this.constructor.MEDIA_FLAG_KEY]: { src, settings: settings2 } } }
    });
  }
  #getRecipients() {
    if (this.options.optionValue === CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value)
      return [];
    const players = this.options.targetUsers.filter((userId) => !game.users.get(userId)?.isGM);
    return players.length ? players : this.options.targetUsers;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.layers.ChatLayer;
    if (!isSubclass13(Class, ChatLayer)) {
      console.warn("Configured ChatLayer override must be a subclass of ChatLayer.");
      Class = ChatLayer;
    }
    return Class;
  }
}
// scripts/layers/scene-layer.mjs
var { isSubclass: isSubclass14 } = foundry.utils;

class SceneLayer {
  constructor(options) {
    if (!options.src || !options.targetArea)
      throw new Error('You must pass a valid "src" and "area document uuid" to instantiate the class "SceneLayer".');
    this.options = { ...options };
  }
  async render() {
    const { targetArea, ...data } = this.options;
    return game.canvas["shm-media-layer"].createAreaMediaData(targetArea, data);
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.layers.SceneLayer;
    if (!isSubclass14(Class, SceneLayer)) {
      console.warn("Configured SceneLayer override must be a subclass of SceneLayer.");
      Class = SceneLayer;
    }
    return Class;
  }
}
// scripts/layers/mixins/_module.mjs
var exports__module5 = {};
__export(exports__module5, {
  MediaMixin: () => MediaMixin,
  DarknessMixin: () => DarknessMixin
});

// scripts/layers/mixins/darkness-mixin.mjs
var { hasProperty } = foundry.utils;
function DarknessMixin(Base) {
  return class extends Base {
    darknessOverlay = null;
    static DEFAULT_OPTIONS = {
      darkness: false,
      sceneId: null
    };
    #darknessSceneId = null;
    #sceneHookId = null;
    #canvasHookId = null;
    #previousCanvasDarknessLevel = null;
    #darknessAnimation = null;
    get canDisplayDarkness() {
      return this.options.darkness && !!this.#darknessSceneId && game.scenes.get(this.#darknessSceneId);
    }
    async#updateDarkness(document2, changed, options, _userId) {
      if (document2.id !== this.#darknessSceneId || !hasProperty(changed, "environment.darknessLevel"))
        return;
      if (!this.darknessOverlay) return;
      if (this.minimized || this.folded) {
        if (this.#darknessAnimation)
          this.#darknessAnimation.cancel();
        this.#darknessAnimation = null;
        this.darknessOverlay.style.opacity = changed.environment.darknessLevel;
        return;
      }
      if (this.#darknessAnimation) {
        this.#darknessAnimation.commitStyles();
        this.#darknessAnimation.cancel();
      }
      const initialOpacity = parseFloat(getComputedStyle(this.darknessOverlay).opacity);
      this.#darknessAnimation = this.darknessOverlay.animate([{ opacity: initialOpacity }, { opacity: changed.environment.darknessLevel }], { duration: options?.animateDarkness ?? 0, fill: "forwards" });
      await this.#darknessAnimation.finished.catch((_error) => null);
      if (this.#darknessAnimation?.playState === "finished") {
        if (this.minimized)
          this.darknessOverlay.style.opacity = changed.environment.darknessLevel;
        else
          this.#darknessAnimation.commitStyles();
        this.#darknessAnimation.cancel();
        this.#darknessAnimation = null;
      }
    }
    #onCanvasEnvironmentChange(config) {
      if (game.canvas.scene.id !== this.#darknessSceneId)
        return;
      const darknessLevel = config.environment?.darknessLevel;
      if (!darknessLevel && darknessLevel !== 0)
        return;
      if (!this.#previousCanvasDarknessLevel) {
        this.#previousCanvasDarknessLevel = darknessLevel;
        return;
      }
      if (this.#previousCanvasDarknessLevel === darknessLevel)
        return;
      const direction = this.#previousCanvasDarknessLevel < darknessLevel ? 1 : 0;
      const duration = Math.abs(direction - darknessLevel) * CONFIG.Canvas.darknessToDaylightAnimationMS;
      this.#updateDarkness(game.scenes.get(this.#darknessSceneId), { environment: { darknessLevel: direction } }, { animateDarkness: duration });
      Hooks.off("configureCanvasEnvironment", this.#canvasHookId);
      this.#canvasHookId = null;
    }
    async _prepareContext(options) {
      return {
        ...await super._prepareContext(options),
        ...this.canDisplayDarkness && {
          darkness: this.canDisplayDarkness,
          darknessColor: new Color(CONFIG.Canvas.darknessColor).css,
          initialOpacity: game.scenes.get(this.#darknessSceneId)?.environment.darknessLevel ?? 0
        }
      };
    }
    _prepareHookContext() {
      return {
        ...super._prepareHookContext(),
        darkness: !!this.canDisplayDarkness
      };
    }
    _configureRenderOptions(options) {
      super._configureRenderOptions(options);
      // Images follow the viewer's canvas only in fullscreen. A shared
      // image may carry the sender's previous scene ID in its options.
      this.#darknessSceneId = this.isVideo ? (this.options.sceneId ?? game.canvas.scene?.id ?? null)
        : this instanceof FullscreenLayer ? (game.canvas.scene?.id ?? this.options.sceneId ?? null) : null;
    }
    #readyHookId = null;
    #syncScene(scene) {
      if (!scene || !this.darknessOverlay) return;
      this.#darknessAnimation?.cancel();
      this.#darknessAnimation = null;
      this.#darknessSceneId = scene.id;
      this.darknessOverlay.style.opacity = String(scene.environment?.darknessLevel ?? 0);
    }
    async _onFirstRender(context, options) {
      await super._onFirstRender(context, options);
      if (this.canDisplayDarkness) {
        this.#sceneHookId = Hooks.on("updateScene", this.#updateDarkness.bind(this));
        if (!this.isVideo && this instanceof FullscreenLayer) {
          this.#readyHookId = Hooks.on("canvasReady", canvas => this.#syncScene(canvas.scene));
        } else this.#canvasHookId = Hooks.on("configureCanvasEnvironment", this.#onCanvasEnvironmentChange.bind(this));
      }
    }
    async _onRender(context, options) {
      await super._onRender(context, options);
      if (this.canDisplayDarkness)
        this.darknessOverlay = this.element.querySelector(".darkness");
      if (this.canDisplayDarkness && !this.isVideo && this instanceof FullscreenLayer)
        this.#syncScene(game.canvas.scene);
    }
    async _postRender(context, options) {
      await super._postRender(context, options);
      if (this.canDisplayDarkness) {
        setTimeout(() => {
          if (this.#canvasHookId) {
            Hooks.off("configureCanvasEnvironment", this.#canvasHookId);
            this.#canvasHookId = null;
          }
        }, 100);
      }
    }
    _onClose(options) {
      super._onClose(options);
      this._resetDarknessState();
      this._resetDarknessDOM();
    }
    _resetDarknessState() {
      if (this.#readyHookId !== null) Hooks.off("canvasReady", this.#readyHookId);
      this.#readyHookId = null;
      if (this.#sceneHookId)
        Hooks.off("updateScene", this.#sceneHookId);
      this.#sceneHookId = null;
      if (this.#canvasHookId)
        Hooks.off("configureCanvasEnvironment", this.#canvasHookId);
      this.#canvasHookId = null;
      this.#darknessSceneId = null;
      this.#previousCanvasDarknessLevel = null;
    }
    _resetDarknessDOM() {
      if (this.#darknessAnimation)
        this.#darknessAnimation.cancel();
      this.#darknessAnimation = null;
      this.darknessOverlay = null;
    }
  };
}
// scripts/layers/mixins/media-mixin.mjs
function MediaMixin(Base) {
  return class extends Base {
    mediaElement = null;
    static DEFAULT_OPTIONS = {
      src: null,
      loop: false,
      mute: false
    };
    #videoElementListener = null;
    #volumeHookId = null;
    get isVideo() {
      return game.modules.shareMedia.utils.isVideo(this.options.src);
    }
    async _prepareContext(options) {
      return {
        ...await super._prepareContext(options),
        isVideo: this.isVideo,
        media: this.options.src,
        passthrough: true,
        autoplay: true
      };
    }
    _prepareHookContext() {
      return {
        ...super._prepareHookContext(),
        src: this.options.src,
        ...this.isVideo && { loop: this.options.loop, mute: this.options.mute }
      };
    }
    async _onFirstRender(context, options) {
      await super._onFirstRender(context, options);
      if (this.isVideo && !this.options.mute) {
        this.#volumeHookId = Hooks.on("globalInterfaceVolumeChanged", (volume) => this.mediaElement.volume = volume);
      }
    }
    async _onRender(context, options) {
      await super._onRender(context, options);
      this.mediaElement = this.element.querySelector("img, video");
      if (this.isVideo && !this.options.mute)
        this.mediaElement.volume = game.settings.get("core", "globalInterfaceVolume");
    }
    async _postRender(context, options) {
      await super._postRender(context, options);
      if (this.isVideo) {
        this.mediaElement.muted = this.options.mute;
        this.mediaElement.loop = this.options.loop;
        if (!this.options.loop) {
          this.#videoElementListener = () => this.close({ animate: this.options.window.frame });
          this.mediaElement.addEventListener("ended", this.#videoElementListener);
        }
      }
    }
    _onClose(options) {
      super._onClose(options);
      this._resetMediaState();
      this._resetMediaDOM();
    }
    _resetMediaState() {
      if (this.#volumeHookId)
        Hooks.off("globalInterfaceVolumeChanged", this.#volumeHookId);
    }
    _resetMediaDOM() {
      if (this.isVideo && this.#videoElementListener)
        this.mediaElement?.removeEventListener("ended", this.#videoElementListener);
      this.#videoElementListener = null;
      this.mediaElement = null;
    }
  };
}
// scripts/layers/_module.mjs
var registerChatMessageActions = () => {
  Hooks.on("getChatMessageContextOptions", (_application, menuItems) => {
    const { MEDIA_FLAG_KEY } = game.modules.shareMedia.layers.chat;
    const entry = {
      label: "share-media.layers.chat.share",
      icon: `<i class="fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}"></i>`,
      visible: (target) => {
        if (!game.user.isGM)
          return false;
        const message = game.messages.get(target.dataset.messageId);
        return message.getFlag("totm", MEDIA_FLAG_KEY);
      },
      onClick: async (_event, target) => {
        const message = game.messages.get(target.dataset.messageId);
        const flags = message.getFlag("totm", MEDIA_FLAG_KEY);
        await new game.modules.shareMedia.shareables.apps.shareSelector(flags).render({
          force: true
        });
      }
    };
    menuItems.splice(0, 0, entry);
  });
  Hooks.on("renderChatMessageHTML", async (message, html, _context) => {
    const { MEDIA_FLAG_KEY } = game.modules.shareMedia.layers.chat;
    const flags = message.getFlag("totm", MEDIA_FLAG_KEY);
    if (!flags)
      return;
    html.classList.add("shm");
    const media = html.querySelector(".media");
    if (!media)
      return;
    media.addEventListener("click", async (_event) => {
      const mode = CONFIG.shareMedia.CONST.LAYERS_MODES.popout;
      const settings2 = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings);
      game.modules.shareMedia.utils.applySettingsToMediaOptions(mode, { settings: settings2 }, flags.settings);
      const optionsSettings = game.modules.shareMedia.utils.getMediaSettings(flags.src, mode, settings2);
      const layer = new game.modules.shareMedia.layers[mode]({
        src: flags.src,
        ...optionsSettings
      });
      await layer.render({ force: true });
    });
  });
};

// scripts/shareables/_module.mjs
var exports__module9 = {};
__export(exports__module9, {
  registerEntitySharingActions: () => registerEntitySharingActions,
  mixins: () => exports__module8,
  apps: () => exports__module7,
  ShareablesManager: () => ShareablesManager
});

// scripts/shareables/shareables-manager.mjs
var { isSubclass: isSubclass15 } = foundry.utils;
var { queryMany: queryMany3 } = User;

class ShareablesManager {
  constructor() {
    if (game.modules.shareMedia.shareables.manager)
      throw new Error("You may not re-construct the singleton ShareablesManager.");
    this._registerUserQueries();
  }
  static get PIPELINE_STEPS() {
    const { LAYERS_MODES: modes, LAYERS_OPTIONS: opts } = CONFIG.shareMedia.CONST;
    return [
      { name: "is-gm", condition: (_options) => true },
      {
        name: "all-users",
        condition: (options) => options.optionName === opts.usersAll.name && options.optionValue === opts.usersAll.value || options.mode === modes.scene
      },
      {
        name: "user-selection",
        condition: (options) => options.optionName === opts.usersSelection.name && options.optionValue === opts.usersSelection.value
      },
      { name: "blacklist-filter", condition: (options) => options.mode !== modes.scene },
      { name: "area-selection", condition: (options) => options.mode === modes.scene },
      {
        name: "has-darkness",
        condition: (options) => options.darkness && options.mode !== modes.scene
      },
      {
        name: "create-local-layer",
        condition: (options) => options.mode === modes.scene
      },
      {
        name: "create-remote-layer",
        condition: (options) => options.mode === modes.popout || options.mode === modes.fullscreen || options.mode === modes.chat
      },
      { name: "store-media", condition: (_options) => true }
    ];
  }
  static PIPELINE_HANDLERS = {
    "is-gm": ShareablesManager._handleIsGm,
    "all-users": ShareablesManager._handleAllUsers,
    "user-selection": ShareablesManager._handleUserSelection,
    "blacklist-filter": ShareablesManager._handleBlackListFilter,
    "area-selection": ShareablesManager._handleAreaSelection,
    "has-darkness": ShareablesManager._handleHasDarkness,
    "create-local-layer": ShareablesManager._handleCreateLocallayer,
    "create-remote-layer": ShareablesManager._handleCreateRemotelayer,
    "store-media": ShareablesManager._handleStoreMedia
  };
  async dispatch(options = {}) {
    if (!this._validateOptions(options))
      return;
    if (options.mode === "chat" && game.modules.shareMedia.utils.isVideo(options.src)) {
      ui.notifications.warn("Режим портрета поддерживает только изображения.");
      return false;
    }
    const pipeline = this.#createExecutionPipeline(options);
    const result = await this.#executePipeline(pipeline, options);
    return !!result;
  }
  _validateOptions(options = {}) {
    const actions = CONFIG.shareMedia.CONST.MEDIA_ACTIONS;
    if (!options.src)
      throw new Error('You must pass a valid "options.src" option to "ShareablesManager.shareMedia".');
    if (!options.mode || !Object.values(actions).flat().map((action) => action.mode).includes(options.mode))
      throw new Error('You must pass a valid "options.mode" option to "ShareablesManager.shareMedia".');
    const hasMatchingOption = actions[options.mode].some(({ optionName, optionValue }) => optionName === options.optionName && optionValue === options.optionValue);
    if (!hasMatchingOption)
      throw new Error('You must pass a valid "optionName" and "optionValue" to "ShareablesManager.shareMedia".');
    return true;
  }
  #createExecutionPipeline(options) {
    return this.constructor.PIPELINE_STEPS.filter((step) => step.condition(options)).map((step) => ({
      type: step.name,
      handler: this.#getHandler(step.name)
    }));
  }
  async#executePipeline(pipeline, options) {
    let context = { ...options };
    for (const step of pipeline) {
      context = await step.handler(context);
      if (!context)
        break;
    }
    Hooks.callAll("share-media.executePipeline", pipeline, options);
    return context;
  }
  #getHandler(stepName) {
    const handler = this.constructor.PIPELINE_HANDLERS[stepName];
    if (!handler)
      throw new Error(`No handler found for step: ${stepName}`);
    return handler.bind(this);
  }
  static async _handleIsGm(context) {
    if (!game.user.isGM) {
      ui.notifications.warn("Only Gamemasters are able to share media!");
      return null;
    }
    return context;
  }
  static async _handleAllUsers(context) {
    const targetUsers = game.users.filter((u) => u.active).map((u) => u.id);
    return { ...context, targetUsers };
  }
  static async _handleUserSelection(context) {
    const options = {};
    if (context.targetUsers)
      options.targetUsers = context.targetUsers;
    const targetUsers = await game.modules.shareMedia.shareables.apps.userSelector.wait(options);
    if (!targetUsers)
      return null;
    return { ...context, targetUsers };
  }
  static async _handleBlackListFilter(context) {
    const { targetUsers, ...data } = context;
    if (!targetUsers || !targetUsers.length)
      return context;
    const blacklistSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.blacklistSettings);
    const allowedUsers = targetUsers.filter((user) => !blacklistSettings.includes(user));
    if (!allowedUsers.length)
      return null;
    return { ...data, targetUsers: allowedUsers };
  }
  static async _handleAreaSelection(context) {
    if (!game.canvas) {
      ui.notifications.warn('An active scene is needed to share with "scene" mode!');
      return null;
    }
    const availableAreas = game.modules.shareMedia.utils.getAvailableAreas();
    if (availableAreas.length === 1) {
      return { ...context, targetArea: availableAreas.at(0).uuid };
    }
    const options = {};
    if (context.targetArea)
      options.targetArea = context.targetArea;
    const targetArea = await game.modules.shareMedia.shareables.apps.areaSelector.wait(options);
    if (!targetArea)
      return null;
    return { ...context, targetArea };
  }
  static async _handleHasDarkness(context) {
    if (!game.canvas)
      return null;
    context.sceneId = game.canvas.scene?.id ?? null;
    return context;
  }
  static async _handleCreateLocallayer(context) {
    const result = await this._renderLayer(context);
    return result ? context : null;
  }
  static async _handleCreateRemotelayer(context) {
    const interactionId = foundry.utils.randomID();
    const contextWithInteraction = { ...context, interactionId, portraitRandom: Math.random(), portraitSettings: getPresentationSettings() };
    const { targetUsers, ...data } = contextWithInteraction;
    if (!targetUsers || !targetUsers.length)
      return null;
    const usersToQuery = targetUsers.map((id) => game.users.get(id)).filter(Boolean);
    const result = await queryMany3(usersToQuery, "share-media.renderLayer", data);
    return result ? contextWithInteraction : null;
  }
  static async _handleStoreMedia(context) {
    const { src, interactionId: _interactionId, portraitRandom: _random, portraitSettings: _presentation, ...settings2 } = context;
    const mediaSidebarSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSidebarSettings);
    if (mediaSidebarSettings.layers[settings2.mode])
      ui["shm-media-sidebar"].storeMedia(src, settings2);
    return context;
  }
  _registerUserQueries() {
    CONFIG.queries["share-media.renderLayer"] = this._renderLayer.bind(this);
  }
  async _renderLayer(data) {
    const { mode, ...options } = data;
    const LayerClass = game.modules.shareMedia.layers[mode];
    if (!LayerClass)
      throw new Error(`Unknown layer mode: ${mode}`);
    const layer = new LayerClass(options);
    return layer.render({ force: true });
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.shareables.ShareablesManager;
    if (!isSubclass15(Class, ShareablesManager)) {
      console.warn("Configured ShareablesManager override must be a subclass of ShareablesManager.");
      Class = ShareablesManager;
    }
    return Class;
  }
}
// scripts/shareables/apps/_module.mjs
var exports__module7 = {};
__export(exports__module7, {
  UserSelector: () => UserSelector,
  ShareSelector: () => ShareSelector,
  AreaSelector: () => AreaSelector
});

// scripts/shareables/apps/user-selector.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin10, ApplicationV2: ApplicationV210 } = foundry.applications.api;
var { isSubclass: isSubclass16 } = foundry.utils;

class UserSelector extends HandlebarsApplicationMixin10(ApplicationV210) {
  static DEFAULT_OPTIONS = {
    id: "shm-user-selector-{id}",
    tag: "form",
    window: {
      get title() {
        return "share-media.shareables.selector.user.label";
      },
      contentClasses: ["standard-form"],
      get icon() {
        return `far ${CONFIG.shareMedia.CONST.ICONS.popoutSelection}`;
      }
    },
    position: {
      width: 400,
      height: "auto"
    },
    form: {
      handler: UserSelector.#onSubmit,
      closeOnSubmit: true
    }
  };
  static PARTS = {
    form: { template: "modules/totm/templates/shareables/user-selector.hbs", root: true }
  };
  _canDetach() {
    return false;
  }
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      users: this.#prepareUsers()
    };
  }
  #prepareUsers() {
    return game.users.filter((user) => user.active).map((user) => ({
      id: user.id,
      name: user.name,
      color: user.color,
      isGM: user.isGM,
      checked: user.isGM || this.options.targetUsers && this.options.targetUsers.includes(user.id)
    }));
  }
  static async#onSubmit(_event, _form, formData) {
    return Object.entries(formData.object).filter(([_, value]) => value === true).map(([key]) => key);
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.shareables.apps.UserSelector;
    if (!isSubclass16(Class, UserSelector)) {
      console.warn("Configured UserSelector override must be a subclass of UserSelector.");
      Class = UserSelector;
    }
    const { WaitableMixin } = CONFIG.shareMedia.shareables.mixins;
    return WaitableMixin(Class);
  }
}
// scripts/shareables/apps/area-selector.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin11, ApplicationV2: ApplicationV211 } = foundry.applications.api;
var { isSubclass: isSubclass17, fromUuid: fromUuid2 } = foundry.utils;

class AreaSelector extends HandlebarsApplicationMixin11(ApplicationV211) {
  static DEFAULT_OPTIONS = {
    id: "shm-area-selector-{id}",
    tag: "form",
    window: {
      title: "share-media.shareables.selector.area.label",
      contentClasses: ["standard-form"],
      get icon() {
        return `fa ${CONFIG.shareMedia.CONST.ICONS.sceneFit}`;
      }
    },
    position: {
      width: 400,
      height: "auto"
    },
    form: {
      handler: AreaSelector.#onSubmit,
      closeOnSubmit: true
    },
    actions: {}
  };
  static PARTS = {
    form: {
      template: "modules/totm/templates/shareables/area-selector.hbs",
      root: true
    }
  };
  #activeWindow = null;
  #areaHighlight = null;
  #canvasTearDownHookId = null;
  _canDetach() {
    return false;
  }
  async _activateArea(uuid) {
    const area = await fromUuid2(uuid);
    const object = game.canvas[area?.collectionName].get(area?.id);
    if (!area || !object)
      return;
    if (!this.#areaHighlight) {
      this.#areaHighlight = game.canvas["shm-media-layer"].addChild(new PIXI.Graphics);
      this.#areaHighlight.eventMode = "none";
      this.#areaHighlight.visible = false;
    }
    this.#areaHighlight.clear();
    this.#areaHighlight.visible = true;
    this.#areaHighlight.beginFill(area.color ?? area.texture.tint, 0.5);
    (area.shape?.polygonTree ?? area.polygonTree).drawShape(this.#areaHighlight);
    this.#areaHighlight.endFill();
  }
  async _deactivateArea(uuid) {
    const area = await fromUuid2(uuid);
    const object = game.canvas[area?.collectionName].get(area?.id);
    if (!area || !object)
      return;
    if (this.#areaHighlight)
      this.#areaHighlight.clear();
  }
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS,
      areas: this.#prepareAreas()
    };
  }
  #prepareAreas() {
    const areas = game.modules.shareMedia.utils.getAvailableAreas().map((area) => ({
      uuid: area.uuid,
      name: area.name,
      color: area.color ?? area.texture.tint,
      checked: area.uuid === this.options.targetArea
    }));
    if (areas.length && !areas.some((area) => area.checked))
      areas.at(0).checked = true;
    return areas;
  }
  static async#onSubmit(_event, _form, formData) {
    if (!Object.keys(formData.object).length)
      return null;
    return formData.object.area;
  }
  #onPointerOver(event) {
    const target = event.target;
    const previousTarget = event.relatedTarget;
    const areaElement = target.closest("[data-area-uuid]");
    if (!areaElement || areaElement.contains(previousTarget))
      return;
    this._activateArea(areaElement.dataset.areaUuid);
  }
  #onPointerOut(event) {
    const target = event.target;
    const nextTarget = event.relatedTarget;
    const areaElement = target.closest("[data-area-uuid]");
    if (!areaElement || areaElement.contains(nextTarget))
      return;
    this._deactivateArea(areaElement.dataset.areaUuid);
  }
  #onDoubleClick(event) {
    const target = event.target;
    const areaElement = target.closest("[data-area-uuid]");
    if (!areaElement)
      return;
    this.form.submit();
  }
  _attachFrameListeners() {
    super._attachFrameListeners();
    this.element.addEventListener("pointerover", this.#onPointerOver.bind(this));
    this.element.addEventListener("pointerout", this.#onPointerOut.bind(this));
    this.element.addEventListener("dblclick", this.#onDoubleClick.bind(this));
  }
  async _preFirstRender(context, options) {
    super._preFirstRender(context, options);
    if (ui.activeWindow && !ui.activeWindow.minimized && !ui.activeWindow.window.windowId) {
      this.#activeWindow = ui.activeWindow;
      this.#activeWindow.minimize();
    }
  }
  async _onFirstRender(context, options) {
    await super._onFirstRender(context, options);
    this.#canvasTearDownHookId = Hooks.once("canvasTearDown", this.close.bind(this));
  }
  _onClose(options) {
    super._onClose(options);
    if (this.#canvasTearDownHookId)
      Hooks.off("canvasTearDown", this.#canvasTearDownHookId);
    this.#canvasTearDownHookId = null;
    if (this.#areaHighlight) {
      this.#areaHighlight.parent.removeChild(this.#areaHighlight);
      this.#areaHighlight.destroy();
    }
    this.#areaHighlight = null;
    if (this.#activeWindow)
      this.#activeWindow.maximize();
    this.#activeWindow = null;
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.shareables.apps.AreaSelector;
    if (!isSubclass17(Class, AreaSelector)) {
      console.warn("Configured AreaSelector override must be a subclass of AreaSelector.");
      Class = AreaSelector;
    }
    const { WaitableMixin } = CONFIG.shareMedia.shareables.mixins;
    return WaitableMixin(Class);
  }
}
// scripts/shareables/apps/share-selector.mjs
var { HandlebarsApplicationMixin: HandlebarsApplicationMixin12, ApplicationV2: ApplicationV212 } = foundry.applications.api;
var { isSubclass: isSubclass18, debounce } = foundry.utils;

class ShareSelector extends HandlebarsApplicationMixin12(ApplicationV212) {
  constructor(options = {}) {
    if (!options.link && (!options.src || typeof options.src !== "string"))
      throw new Error('You may note create a ShareSelector application without or with a malformated "options.src" option.');
    if (options.link) {
      options.settings = {
        mode: CONFIG.shareMedia.CONST.LAYERS_MODES.popout,
        optionName: CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.name,
        optionValue: CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value
      };
    }
    super(options);
  }
  static DEFAULT_OPTIONS = {
    id: "shm-share-selector-{id}",
    tag: "form",
    window: {
      get title() {
        return "share-media.shareables.selector.share.label";
      },
      contentClasses: ["shm"],
      get icon() {
        return `fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}`;
      }
    },
    position: {
      width: 520,
      height: "auto",
      top: 100
    },
    form: {
      handler: ShareSelector.#onSubmit
    },
    actions: {
      configureMode: ShareSelector.#onConfigureMode,
      configureSetting: ShareSelector.#onConfigureSetting
    },
    src: null,
    link: false,
    settings: {}
  };
  static PARTS = {
    link: { template: "modules/totm/templates/shareables/share-selector-link.hbs" },
    media: { template: "modules/totm/templates/partials/media.hbs" },
    form: { template: "modules/totm/templates/shareables/share-selector-form.hbs" }
  };
  #shareOptions = {
    src: null,
    mode: null,
    optionName: null,
    optionValue: null,
    settings: game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.mediaSettings)
  };
  #linkElement = null;
  #linkListener = null;
  _canDetach() {
    return false;
  }
  _configureRenderOptions(options) {
    super._configureRenderOptions(options);
    if (options.isFirstRender) {
      if (this.options.link && !this.options.src)
        options.parts = ["link"];
      else
        options.parts = ["media", "form"];
      this.#shareOptions.src = this.options.src || null;
      game.modules.shareMedia.utils.applySettingsToMediaOptions(this.options.settings.mode, this.#shareOptions, this.options.settings);
    }
    if (options.src)
      this.#shareOptions.src = options.src;
  }
  async _prepareContext(options) {
    return {
      ...await super._prepareContext(options),
      icons: CONFIG.shareMedia.CONST.ICONS
    };
  }
  async _preparePartContext(partId, context, _options) {
    switch (partId) {
      case "media":
        context.src = this.#shareOptions.src;
        context.isVideo = game.modules.shareMedia.utils.isVideo(this.#shareOptions.src);
        if (context.isVideo)
          context.videoIcon = CONFIG.shareMedia.CONST.ICONS.play;
        if (context.isVideo)
          context.metadata = true;
        break;
      case "form":
        context.mediaActions = this.#prepareActions();
        context.mediaSettings = this.#prepareSettings();
        break;
    }
    return context;
  }
  #prepareActions() {
    const actions = CONFIG.shareMedia.CONST.MEDIA_ACTIONS;
    return Object.entries(actions).reduce((acc, [mode, items]) => {
      acc[mode] = items.map((item) => {
        item.label = `${item.i18nKey}.label`;
        item.description = `${item.i18nKey}.description`;
        item.icon = item.i18nKey;
        item.active = item.mode === this.#shareOptions.mode && this.#shareOptions.optionName === item.optionName && this.#shareOptions.optionValue === item.optionValue;
        return item;
      });
      return acc;
    }, {});
  }
  #prepareSettings() {
    return Object.entries(this.#shareOptions.settings).reduce((acc, [category, options]) => {
      const validator = CONFIG.shareMedia.CONST.MEDIA_SETTINGS_VALIDATORS[category];
      if (!validator)
        throw new Error(`Missing validator for setting "${category}".`);
      const isVisible = validator(this.#shareOptions.src) && (category === this.#shareOptions.mode || !Object.hasOwn(CONFIG.shareMedia.CONST.LAYERS_MODES, category));
      acc[category] = {
        category,
        label: `categories.${category}`,
        isVisible
      };
      acc[category].options = Object.entries(options).map(([name, value]) => ({
        name,
        value,
        icon: name,
        label: `${name}.label`,
        description: `${name}.description`
      }));
      return acc;
    }, {});
  }
  async _onRender(context, options) {
    await super._onRender(context, options);
    if (this.options.link)
      this.#linkElement = this.element.querySelector("#link");
  }
  async _postRender(context, options) {
    await super._postRender(context, options);
    if (this.options.link) {
      this.#linkListener = debounce(this.#parseMediaLink.bind(this), 300);
      this.#linkElement.addEventListener("input", this.#linkListener);
    }
  }
  async _onClose(options) {
    super._onClose(options);
    if (this.#linkListener)
      this.#linkElement.removeEventListener("input", this.#linkListener);
    this.#linkListener = null;
    this.#linkElement = null;
  }
  static async#onConfigureMode(_event, target) {
    const { mode, optionName, optionValue } = target.dataset ?? {};
    if (!mode || !optionName || !optionValue)
      return;
    Object.assign(this.#shareOptions, { mode, optionName, optionValue });
    await this.render({ parts: ["form"] });
  }
  static async#onConfigureSetting(_event, target) {
    const { category, setting } = target.dataset ?? {};
    if (!category || !setting)
      return;
    this.#shareOptions.settings[category][setting] = !this.#shareOptions.settings[category][setting];
    await this.render({ parts: ["form"] });
  }
  static async#onSubmit(_event, _form, _formData) {
    if (!this.#shareOptions.mode || !this.#shareOptions.optionName || !this.#shareOptions.optionValue)
      return;
    const optionsSettings = game.modules.shareMedia.utils.getMediaSettings(this.#shareOptions.src, this.#shareOptions.mode, this.#shareOptions.settings);
    const { settings: _settings, ...shareOptions } = this.#shareOptions;
    const options = {
      src: this.#shareOptions.src,
      ...shareOptions,
      ...optionsSettings
    };
    const result = await game.modules.shareMedia.shareables.manager.dispatch(options);
    if (result)
      this.close();
    return result;
  }
  #parseMediaLink(event) {
    const value = event.target.value;
    try {
      new URL(value);
    } catch (_error) {
      return;
    }
    this.render({ parts: ["media", "form"], src: value, force: true });
  }
  static get implementation() {
    let Class = CONFIG.shareMedia.shareables.apps.ShareSelector;
    if (!isSubclass18(Class, ShareSelector)) {
      console.warn("Configured ShareSelector override must be a subclass of ShareSelector.");
      Class = ShareSelector;
    }
    return Class;
  }
}
// scripts/shareables/mixins/_module.mjs
var exports__module8 = {};
__export(exports__module8, {
  WaitableMixin: () => WaitableMixin
});

// scripts/shareables/mixins/waitable-mixin.mjs
function WaitableMixin(Base) {
  return class extends Base {
    static async wait(options) {
      return new Promise((resolve) => {
        const originalSubmit = this.DEFAULT_OPTIONS.form.handler;
        const selector = new this.implementation({
          ...options,
          form: {
            handler: async (event, form, formData) => {
              const result = await originalSubmit.call(this, event, form, formData);
              resolve(result);
            }
          }
        });
        selector.addEventListener("close", () => {
          resolve(null);
        }, { once: true });
        selector.render({ force: true });
      });
    }
  };
}
// scripts/shareables/_module.mjs
var registerEntitySharingActions = () => {
  const entitySharingSettings = game.modules.shareMedia.settings.get(CONFIG.shareMedia.CONST.MODULE_SETTINGS.entitySharingSettings);
  for (const [entity, config] of Object.entries(entitySharingSettings)) {
    const baseName = entity.slice(0, -1);
    const baseConfig = CONFIG[baseName.charAt(0).toUpperCase() + baseName.slice(1)];
    const documentName = baseConfig.documentClass.documentName;
    const options = {
      settings: {
        mode: CONFIG.shareMedia.CONST.LAYERS_MODES.popout,
        optionName: CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.name,
        optionValue: CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value
      }
    };
    if (config.sheetHeader) {
      const hookNameV2 = `getHeaderControls${documentName}SheetV2`;
      Hooks.on(hookNameV2, (application, controls) => {
        if (!game.user.isGM)
          return;
        if (application.document?.collection !== game[entity])
          return;
        const document2 = application.document;
        const entry = {
          label: "share-media.shareables.selector.entities.label",
          icon: `<i class="fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}"></i>`,
          visible: (_target) => {
            const { img } = document2.constructor.getDefaultArtwork(document2?._source);
            return document2.img !== img;
          },
          onClick: (_event, _target) => {
            options.src = document2.img;
            if (config.caption)
              options.settings.caption = document2.name;
            new game.modules.shareMedia.shareables.apps.shareSelector(options).render({
              force: true
            });
          }
        };
        controls.splice(0, 0, entry);
      });
      const hookNameV1 = `get${documentName}SheetHeaderButtons`;
      Hooks.on(hookNameV1, (application, buttons) => {
        if (!game.user.isGM)
          return;
        if (application.document?.collection !== game[entity])
          return;
        const document2 = application.document;
        const entry = {
          label: "share-media.shareables.selector.entities.label",
          icon: `<i class="fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}"></i>`,
          onClick: () => {
            options.src = document2.img;
            if (config.caption)
              options.settings.caption = document2.name;
            new game.modules.shareMedia.shareables.apps.shareSelector(options).render({
              force: true
            });
          }
        };
        buttons.splice(0, 0, entry);
      });
    }
    if (config.sheetMenu) {
      const hookName = `get${documentName}ContextOptions`;
      Hooks.on(hookName, (application, menuItems) => {
        if (!game.user.isGM)
          return;
        if (application.collection !== game[entity])
          return;
        const entry = {
          label: "share-media.shareables.selector.entities.label",
          icon: `<i class="fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}"></i>`,
          visible: (target) => {
            const document2 = game[entity].get(target.dataset.entryId);
            const { img } = document2.constructor.getDefaultArtwork(document2._source);
            return document2.img !== img;
          },
          onClick: (_event, target) => {
            const document2 = game[entity].get(target.dataset.entryId);
            options.src = document2.img;
            if (config.caption)
              options.settings.caption = document2.name;
            new game.modules.shareMedia.shareables.apps.shareSelector(options).render({
              force: true
            });
          }
        };
        menuItems.splice(0, 0, entry);
      });
    }
    if (config.hud) {
      const entityName = entity === "actors" ? "Token" : documentName;
      const hookName = `render${entityName}HUD`;
      Hooks.on(hookName, (application, element, _context, _options) => {
        if (!game.user.isGM)
          return;
        if (!application.object.document.texture.src)
          return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "control-icon";
        button.dataset.tooltipClass = "shm";
        button.dataset.tooltipHtml = _loc("share-media.shareables.selector.entities.label");
        if (application.object[baseName]) {
          button.dataset.tooltipHtml += "<br>" + _loc("share-media.shareables.selector.entities.contextmenu");
        }
        button.innerHTML = `<i class="fa ${CONFIG.shareMedia.CONST.ICONS.shareAgain}" inert></i>`;
        button.addEventListener("click", () => {
          options.src = application.object.document.texture.src;
          if (config.caption)
            options.settings.caption = application.object.document.name;
          new game.modules.shareMedia.shareables.apps.shareSelector(options).render({
            force: true
          });
        });
        if (application.object[baseName]) {
          button.addEventListener("contextmenu", () => {
            options.src = application.object[baseName].img;
            if (config.caption)
              options.settings.caption = application.object[baseName].name;
            new game.modules.shareMedia.shareables.apps.shareSelector(options).render({
              force: true
            });
          });
        }
        const leftCol = element.querySelector(".col.left");
        if (leftCol)
          leftCol.appendChild(button);
      });
    }
  }
};

// scripts/api.mjs
class Api {
  static share(src, settings2 = {}) {
    if (!game.user.isGM)
      return;
    const shareSelector = new game.modules.shareMedia.shareables.apps.shareSelector({
      src,
      settings: settings2
    });
    return shareSelector.render({ force: true });
  }
  static popoutToAllUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.popout;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static popoutToSomeUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.popout;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static fullscreenToAllUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.fullscreen;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static fullscreenToSomeUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.fullscreen;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static chatToAllUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.chat;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersAll.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static chatToSomeUsers(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.chat;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.usersSelection.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static sceneFit(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.scene;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.displayFit.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.displayFit.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
  static sceneFill(options = {}) {
    if (!game.user.isGM)
      return;
    options.mode = CONFIG.shareMedia.CONST.LAYERS_MODES.scene;
    options.optionName = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.displayFill.name;
    options.optionValue = CONFIG.shareMedia.CONST.LAYERS_OPTIONS.displayFill.value;
    return game.modules.shareMedia.shareables.manager.dispatch(options);
  }
}

// scripts/module.mjs
Hooks.once("init", () => {
  if (game.modules.get("share-media")?.active) return;
  CONFIG.shareMedia = {
    CONST: exports_const,
    settings: SettingsCache,
    utils: exports_utils,
    ui: exports__module2,
    canvas: exports__module4,
    layers: exports__module6,
    shareables: exports__module9,
    api: Api
  };
  initializeSettings();
  Hooks.callAll("shareMedia.init", CONFIG.shareMedia);
  Object.defineProperty(game.modules, "shareMedia", {
    get: () => game.modules.get("totm"),
    configurable: false,
    enumerable: false
  });
  Object.defineProperties(game.modules.shareMedia, {
    settings: { value: CONFIG.shareMedia.settings, enumerable: true },
    utils: { value: CONFIG.shareMedia.utils, enumerable: true },
    ui: { value: {}, enumerable: true },
    canvas: { value: { apps: {} }, enumerable: true },
    layers: { value: {}, enumerable: true },
    shareables: { value: { apps: {} }, enumerable: true },
    collections: { value: { apps: {} }, enumerable: true },
    api: { value: CONFIG.shareMedia.api, enumerable: true }
  });
  CONFIG.shareMedia.canvas.registerRegionBehaviors();
  CONFIG.shareMedia.canvas.registerTileConfiguration();
  CONFIG.shareMedia.canvas.registerMediaLayer();
  CONFIG.shareMedia.ui.registerMediaSidebar();
  CONFIG.shareMedia.shareables.registerEntitySharingActions();
  CONFIG.shareMedia.layers.registerChatMessageActions();
  CONFIG.shareMedia.utils.registerHandlebarsPartials();
});
Hooks.once("setup", () => {
  if (game.modules.get("share-media")?.active) return;
  const config = CONFIG.shareMedia;
  const module = game.modules.shareMedia;
  module.ui.detector = new config.ui.MediaDetector.implementation;
  module.ui.overlay = new config.ui.MediaOverlay.implementation;
  module.ui.browser = config.ui.MediaBrowser.implementation;
  module.canvas.mediaSprite = config.canvas.MediaSprite.implementation;
  module.canvas.regionSprite = config.canvas.RegionSprite.implementation;
  module.canvas.tileSprite = config.canvas.TileSprite.implementation;
  module.canvas.apps.hud = config.canvas.apps.MediaHUD.implementation;
  module.layers.popout = config.layers.PopoutLayer.implementation;
  module.layers.fullscreen = config.layers.FullscreenLayer.implementation;
  module.layers.chat = PortraitLayer;
  module.layers.scene = config.layers.SceneLayer.implementation;
  module.shareables.manager = new config.shareables.ShareablesManager.implementation;
  module.shareables.apps.userSelector = config.shareables.apps.UserSelector.implementation;
  module.shareables.apps.areaSelector = config.shareables.apps.AreaSelector.implementation;
  module.shareables.apps.shareSelector = config.shareables.apps.ShareSelector.implementation;
});
Hooks.once("ready", async () => {
  if (game.modules.get("share-media")?.active) return;
  const module = game.modules.shareMedia;
  await runMigrations();
  Hooks.callAll("shareMedia.ready", module);
});
