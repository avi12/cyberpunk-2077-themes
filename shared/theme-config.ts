import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type { UserConfig, UserManifest } from "wxt";

const PLACEHOLDER_OUTPUT = "placeholder.js";
const NEW_TAB_BACKGROUND = "images/new-tab-background.png";
const SHARED_DIR = dirname(fileURLToPath(import.meta.url));
// One picture per browser family, shared by every theme and copied into each build instead of duplicated per package.
// Chrome (and Edge, which installs the Chrome build) gets the smaller one, Firefox the full 4K one.
const BACKGROUNDS = {
  chrome: join(SHARED_DIR, "new-tab-background-chrome.png"),
  firefox: join(SHARED_DIR, "new-tab-background-firefox.png")
};

const IMAGES = {
  theme_frame: "images/window-frame.png",
  theme_frame_inactive: "images/window-frame-inactive.png",
  theme_ntp_background: NEW_TAB_BACKGROUND
};

const PROPERTIES = {
  ntp_background_alignment: "center",
  ntp_background_repeat: "no-repeat"
};

// Firefox ignores Chrome's omnibox_* keys and paints the address bar from toolbar_field*, so those are derived from them.
function withFirefoxAddressBar(colors: Theme["colors"]) {
  if (!colors) {
    return colors;
  }

  const { omnibox_background, omnibox_text } = colors;
  return {
    ...colors,
    toolbar_field: omnibox_background,
    toolbar_field_focus: omnibox_background,
    toolbar_field_text: omnibox_text,
    toolbar_field_text_focus: omnibox_text
  };
}

type Theme = NonNullable<UserManifest["theme"]>;

interface ThemeOptions {
  name: string;
  description: string;
  author: string;
  geckoId: string;
  colors: Theme["colors"];
  tints: Theme["tints"];
}

// A theme has no code: the whole extension is its manifest and the images in public/.
export function getThemeConfig({ name, description, author, geckoId, colors, tints }: ThemeOptions) {
  const config: UserConfig = {
    manifest({ browser }) {
      return {
        name,
        description,
        icons: {
          128: "icon-128.png"
        },
        ...(browser === "firefox" && {
          author,
          browser_specific_settings: {
            gecko: {
              id: geckoId
            }
          }
        }),
        theme: {
          images: IMAGES,
          colors: browser === "firefox" ? withFirefoxAddressBar(colors) : colors,
          tints,
          properties: PROPERTIES
        }
      };
    },
    publicDir: "public",
    outDir: "dist",
    hooks: {
      "build:done"(wxt) {
        rmSync(join(wxt.config.outDir, PLACEHOLDER_OUTPUT), { force: true });
        mkdirSync(join(wxt.config.outDir, dirname(NEW_TAB_BACKGROUND)), { recursive: true });
        cpSync(
          wxt.config.browser === "firefox" ? BACKGROUNDS.firefox : BACKGROUNDS.chrome,
          join(wxt.config.outDir, NEW_TAB_BACKGROUND)
        );
      }
    }
  };
  return config;
}
