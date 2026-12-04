import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  getAgentDir,
  type ExtensionAPI,
  type ExtensionContext,
} from "@earendil-works/pi-coding-agent";
import {
  contextMessages,
  latestMarkerIsActive,
} from "./context-compat";

const EXTENSION_DIR = dirname(fileURLToPath(import.meta.url));
const SKILL_PATH = join(
  EXTENSION_DIR,
  "..",
  "skills",
  "clarity-mode",
  "SKILL.md",
);
const STATE_ENTRY_TYPE = "clarity-mode-state";
const RULES_MESSAGE_TYPE = "clarity-mode-rules";
const DISABLED_MESSAGE_TYPE = "clarity-mode-disabled";
const STATUS_KEY = "clarity-mode";
const DISABLE_CONFIRMATION = "Clarity Mode disabled.";
const STOP_PHRASES = new Set(["stop clarity mode", "normal mode"]);
const RULES_HEADER =
  'CLARITY MODE ACTIVE. The ruleset below applies to every response until turned off. "stop clarity mode" or "normal mode" turns it off for this session.';
const DISABLED_NOTICE =
  "CLARITY MODE OFF. Ignore the clarity-mode ruleset injected earlier in this conversation and return to your default response style.";

type ClarityModeState = {
  enabled: boolean;
};

type ClarityConfig = {
  alwaysOn?: boolean;
  hideStatus?: boolean;
};

type OmpSessionSwitchAPI = {
  on(
    event: "session_switch",
    handler: (event: unknown, ctx: ExtensionContext) => Promise<void>,
  ): unknown;
};

function loadConfig(): ClarityConfig {
  try {
    return JSON.parse(
      readFileSync(join(getAgentDir(), "clarity-mode.json"), "utf8"),
    );
  } catch {
    return {};
  }
}

function stripFrontmatter(content: string): string {
  return content
    .replace(
      /^---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*(?:\r?\n|$)/,
      "",
    )
    .trim();
}

function loadRules(): string {
  let content: string;

  try {
    content = readFileSync(SKILL_PATH, "utf8");
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Unable to load clarity-mode rules from ${SKILL_PATH}: ${reason}`,
    );
  }

  const rules = stripFrontmatter(content);
  if (!rules) {
    throw new Error(`The clarity-mode rules file is empty: ${SKILL_PATH}`);
  }

  return rules;
}

function getSavedState(ctx: ExtensionContext): boolean | undefined {
  let savedState: boolean | undefined;

  for (const entry of ctx.sessionManager.getBranch()) {
    if (entry.type !== "custom" || entry.customType !== STATE_ENTRY_TYPE) {
      continue;
    }

    const data = entry.data as Partial<ClarityModeState> | undefined;
    if (typeof data?.enabled === "boolean") {
      savedState = data.enabled;
    }
  }

  return savedState;
}

/**
 * Whether the rules are still live in the context the model actually receives.
 *
 * Only the newest marker counts: a later "disabled" notice cancels an earlier
 * ruleset, and compaction drops summarized entries so the ruleset has to be
 * injected again.
 */
function rulesAreInContext(ctx: ExtensionContext): boolean {
  return latestMarkerIsActive(
    contextMessages(ctx.sessionManager),
    RULES_MESSAGE_TYPE,
    DISABLED_MESSAGE_TYPE,
  );
}

export default function clarityModeExtension(pi: ExtensionAPI) {
  const rules = loadRules();
  const alwaysOnFlag = join(getAgentDir(), ".clarity-mode-always");
  const config = loadConfig();
  let enabled = false;

  const updateStatus = (ctx: ExtensionContext): void => {
    if (!enabled || config.hideStatus) {
      ctx.ui.setStatus(STATUS_KEY, undefined);
      return;
    }

    // ctx.ui.theme is undefined outside interactive mode (RPC/print web-ui
    // path) — fall back to plain text so session_start never throws.
    const theme = ctx.ui.theme as unknown as { fg?: (c: string, t: string) => string } | undefined;
    const dot = theme?.fg?.("success", "●") ?? "●";
    const label = theme?.fg?.("accent", "CLARITY ON") ?? "CLARITY ON";
    ctx.ui.setStatus(STATUS_KEY, `${dot} ${label}`);
  };

  /**
   * Keep the conversation in sync with the current mode, the way the Claude Code
   * SessionStart hook does: inject the ruleset once, never per request.
   */
  const syncContext = (ctx: ExtensionContext): void => {
    const injected = rulesAreInContext(ctx);

    if (enabled && !injected) {
      pi.sendMessage(
        {
          customType: RULES_MESSAGE_TYPE,
          content: `${RULES_HEADER}\n\n${rules}`,
          display: false,
        },
        { triggerTurn: false },
      );
      return;
    }

    if (!enabled && injected) {
      pi.sendMessage(
        {
          customType: DISABLED_MESSAGE_TYPE,
          content: DISABLED_NOTICE,
          display: false,
        },
        { triggerTurn: false },
      );
    }
  };

  const restoreState = (ctx: ExtensionContext): void => {
    const savedState = getSavedState(ctx);
    const enabledByDefault =
      pi.getFlag("clarity") === true ||
      config.alwaysOn === true ||
      existsSync(alwaysOnFlag);

    enabled = savedState ?? enabledByDefault;
    updateStatus(ctx);
    syncContext(ctx);
  };

  const setEnabled = (nextEnabled: boolean, ctx: ExtensionContext): void => {
    enabled = nextEnabled;
    pi.appendEntry(STATE_ENTRY_TYPE, { enabled } satisfies ClarityModeState);
    updateStatus(ctx);
    syncContext(ctx);
    ctx.ui.notify(`Clarity Mode ${enabled ? "enabled" : "disabled"}`, "info");
  };

  pi.registerFlag("clarity", {
    description: "Start with answer-first output enabled",
    type: "boolean",
    default: false,
  });

  pi.registerCommand("clarity-mode", {
    description: "Toggle answer-first output for this session",
    handler: async (args, ctx) => {
      const argument = args.trim().toLowerCase();

      if (argument === "") {
        setEnabled(!enabled, ctx);
        return;
      }

      if (argument === "on") {
        setEnabled(true, ctx);
        return;
      }

      if (argument === "off" || argument === "stop") {
        setEnabled(false, ctx);
        return;
      }

      ctx.ui.notify("Usage: /clarity-mode [on|off]", "warning");
    },
  });

  pi.on("input", async (event, ctx) => {
    const input = event.text.trim().toLowerCase();

    // Keep the built-in skill command working as an alias without letting Pi
    // expand a second copy of the same rules into the conversation.
    if (input === "/skill:clarity-mode") {
      setEnabled(true, ctx);
      return { action: "handled" };
    }

    if (enabled && STOP_PHRASES.has(input)) {
      setEnabled(false, ctx);

      if (ctx.hasUI) {
        return { action: "handled" };
      }

      return {
        action: "transform",
        text: `Reply with exactly: ${DISABLE_CONFIRMATION}`,
      };
    }

    return { action: "continue" };
  });

  pi.on("session_start", async (_event, ctx) => restoreState(ctx));
  // OMP emits session_switch instead of session_start for /new, /resume and
  // /fork. Pi never emits it, and Pi's types do not declare it.
  (pi as unknown as OmpSessionSwitchAPI).on(
    "session_switch",
    async (_event, ctx) => restoreState(ctx),
  );
  pi.on("session_tree", async (_event, ctx) => restoreState(ctx));
  pi.on("session_compact", async (_event, ctx) => syncContext(ctx));
}
