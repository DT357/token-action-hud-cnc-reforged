/**
 * @file module.js
 * @description Token Action HUD C&C Reforged, based on the original integration.
 * @author FistanRaist
 * @version 0.1.1-beta.2
 * @license MIT License - See LICENSE file for details
 * @module token-action-hud-cnc-reforged
 * @requires token-action-hud-core@2.1
 */

console.log("Initializing Castles & Crusades TAH Addon");

// Load custom CSS
globalThis.Hooks?.once("init", async () => {
  const cssPath = "modules/token-action-hud-cnc-reforged/styles/tah-cnc.css";
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.type = "text/css";
  link.href = cssPath;
  document.head.appendChild(link);
  console.log(`Attempting to load CSS from: ${link.href}`);
  link.onload = () => console.log(`CSS loaded successfully: ${cssPath}`);
  link.onerror = (e) => console.error(`CSS load failed for ${cssPath} with error:`, e);

  try {
    const response = await fetch(cssPath);
    if (!response.ok) {
      console.error(`Failed to fetch CSS: ${response.status} ${response.statusText}`);
      return;
    }
    const contentType = response.headers.get("content-type");
    console.log(
      "CSS fetch response:",
      response.ok ? "OK" : "Failed",
      "Status:",
      response.status,
      "Content-Type:",
      contentType
    );
    if (contentType && contentType.includes("text/css")) {
      console.log("CSS MIME type is correct");
    } else {
      console.error("CSS MIME type incorrect or file not found, received:", contentType);
    }
    const cssText = await response.text();
    console.log("CSS file contents:", cssText);
  } catch (e) {
    console.error("CSS fetch error:", e);
  }
});

import { MODULE_ID, CORE_API_FAMILY } from "./scripts/constants.js";
import { createSystemManager } from "./scripts/system-manager.js";
import { loadCncWorkflows } from "./scripts/cnc-workflows.js";

const registrations = new WeakMap();

// TAH-01. Core 2.1.2 drops the group menu listener when the HUD root is replaced.
function registerReopenedGroupMenu({ Hooks, game, foundry }) {
  Hooks.once("closeTokenActionHud", (hud) => {
    const menus = new WeakMap();
    Hooks.on("tokenActionHudCoreGroupContextMenu", (items, manager) => {
      if (hud !== game.tokenActionHud || manager.tokenActionHud !== hud) return;
      const groups = hud.element?.querySelector('[data-part="groups"]');
      if (!groups || !game.settings.get("token-action-hud-core", "enableCustomization")) return;
      let menu = menus.get(groups);
      if (!menu) {
        const Menu = foundry.applications.ux.ContextMenu.implementation;
        const selector = '.tah-unlocked :is([data-part="groupButton"], [data-part="listSubgroupTitle"])';
        menu = new Menu(groups, selector, [], { fixed: true, jQuery: false });
        menus.set(groups, menu);
      }
      menu.onOpen = () => {
        if (hud !== game.tokenActionHud || !hud.element?.contains(groups) || !hud.isUnlocked
            || !game.settings.get("token-action-hud-core", "enableCustomization")) {
          menu.menuItems = [];
          return;
        }
        menu.menuItems = game.release.generation === 13 ? items.map((item) => ({
          ...item,
          name: item.name ?? item.label,
          condition: item.condition ?? item.visible,
          callback: item.callback ?? ((target, event) => item.onClick(event, target)),
        })) : items;
      };
    });
  });
}

/** Core does not await hooks, so initialization failures are caught here. */
export async function registerIntegration(coreModule, { runtime = globalThis, loadAdapter = loadCncWorkflows } = {}) {
  const module = runtime.game.modules.get(MODULE_ID);
  if (!module) return null;
  if (registrations.has(module)) return registrations.get(module);
  const registration = Promise.resolve().then(async () => {
    try {
      for (const name of ["ActionHandler", "RollHandler", "SystemManager"]) {
        if (typeof coreModule.api?.[name] !== "function") throw new Error("Missing Core API: " + name);
      }
      const workflows = await loadAdapter({ runtime });
      module.api = {
        requiredCoreModuleVersion: CORE_API_FAMILY,
        SystemManager: createSystemManager(coreModule.api, workflows, runtime),
      };
      if (coreModule.version === "2.1.2") registerReopenedGroupMenu(runtime);
      runtime.Hooks.callAll("tokenActionHudSystemReady", module);
      return module;
    } catch (error) {
      runtime.console.error("C&C Reforged | Initialization failed", error);
      runtime.ui?.notifications?.error("C&C Reforged could not initialize; see the console.");
      return null;
    }
  });
  registrations.set(module, registration);
  return registration;
}

globalThis.Hooks?.once("tokenActionHudCoreApiReady", (coreModule) => registerIntegration(coreModule));
