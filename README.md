# Cyberpunk 2077 themes

| [![Chrome Web Store users (light)](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fchromewebstore.google.com%2Fdetail%2Fcdmcmgnohlgikjiaebdchocjnmcpooff&search=%28%5B0-9%5D%5B0-9%2C%5D%2A%29%20users&replace=%241%E2%80%87%E2%80%8B&labelColor=f1f3f4&color=white&label=Chrome%20Web%20Store%20users%20%28light%29&style=flat-square&logo=googlechrome&logoColor=4285F4)](https://chromewebstore.google.com/detail/cdmcmgnohlgikjiaebdchocjnmcpooff) | [![Firefox Add-ons users (light)](https://img.shields.io/amo/users/cyberpunk-2077-light@avi12.com?labelColor=f1f3f4&color=white&label=Firefox%20Add-ons%20users%20%28light%29&style=flat-square&logo=firefoxbrowser)](https://addons.mozilla.org/firefox/addon/cyberpunk-2077-light@avi12.com) |
| :--- | :--- |
| [![Chrome Web Store users (dark)](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fchromewebstore.google.com%2Fdetail%2Ffdniepnomknkniipnhignpjmblobockh&search=%28%5B0-9%5D%5B0-9%2C%5D%2A%29%20users&replace=%241&labelColor=f1f3f4&color=white&label=Chrome%20Web%20Store%20users%20%28dark%29&style=flat-square&logo=googlechrome&logoColor=4285F4)](https://chromewebstore.google.com/detail/fdniepnomknkniipnhignpjmblobockh) | [![Firefox Add-ons users (dark)](https://img.shields.io/amo/users/cyberpunk-2077-dark@avi12.com?labelColor=f1f3f4&color=white&label=Firefox%20Add-ons%20users%20%28dark%29&style=flat-square&logo=firefoxbrowser)](https://addons.mozilla.org/firefox/addon/cyberpunk-2077-dark@avi12.com) |

Two browser themes in the Cyberpunk UX kit's red, cyan and teal, each a [WXT](https://wxt.dev) extension.

> **Not affiliated.** This is an unofficial fan project. It is not affiliated with, endorsed by or sponsored by CD PROJEKT S.A. or CD PROJEKT RED. "Cyberpunk 2077" is a trademark of CD PROJEKT S.A.

![Cyberpunk 2077 Light](docs/screenshot-light.png)

![Cyberpunk 2077 Dark](docs/screenshot-dark.png)

For the full browser Cyberpunk overhaul, use [Edge+](https://github.com/avi12/edge-plus) with [Cyberpunk 2077 New Tab](https://github.com/avi12/cyberpunk-2077-new-tab)

| Package          | Theme                |
| ---------------- | -------------------- |
| `packages/dark`  | Cyberpunk 2077 Dark  |
| `packages/light` | Cyberpunk 2077 Light |

## Build

```
bun install
bun run ext:build   # packages/<theme>/dist/chrome-mv3, load it unpacked
bun run ext:zip     # builds first, then zips for the stores
```

## Develop

```
bun run dev:dark           # Chrome
bun run dev:dark:edge      # Edge
bun run dev:dark:firefox   # Firefox
bun run dev:light          # same for the light theme (:edge, :firefox)
```

[ext-dev-server](https://github.com/avi12/ext-dev-server) builds the theme, opens it in an isolated, muted copy of your browser profile and repaints the running browser on every save of `wxt.config.ts`, `public/` or `shared/`, with no restart. It needs a Rust toolchain; the first run compiles it. Opera can't apply extension themes, so it has no dev script.

A theme has no code: each package's `wxt.config.ts` manifest is the whole theme (colours, tints, images) and `public/images/` holds the frame pictures, and `shared/new-tab-background-chrome.png` (2730x1536) and `shared/new-tab-background-firefox.png` (4K) are the new tab pictures both themes copy into their build, per browser (Chromium rejects a theme image whose decoded size (width x height x 4 bytes) exceeds 4096 x 4096 bytes, which is 16 MB decoded or about 4.19 megapixels, whatever the file size. At install, [`ImageSanitizer`](https://github.com/chromium/chromium/blob/ff5d2c210707c40033a0f573432b6b95b6648e7a/extensions/browser/image_sanitizer.cc#L25) passes that limit to [`ResizeImage`](https://github.com/chromium/chromium/blob/ff5d2c210707c40033a0f573432b6b95b6648e7a/services/data_decoder/image_decoder_impl.cc#L26-L52), which discards the image. Chrome and Edge therefore cannot get the 4K one).

## License

[Apache 2.0](LICENSE). Redistributions and derivative works must keep the copyright notice and the [NOTICE](NOTICE) file, which credits [Avi](https://avi12.com).

## Support

[GitHub Sponsors](https://github.com/sponsors/avi12) or [PayPal](https://www.paypal.com/paypalme/avi12).
