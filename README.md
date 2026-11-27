# Cyberpunk 2077 themes

![Chrome Web Store users (light)](https://badgen.net/chrome-web-store/users/cdmcmgnohlgikjiaebdchocjnmcpooff?label=Chrome%20Web%20Store%20users%20%28light%29&icon=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjNDI4NUY0IiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMEM4LjIxIDAgNC44MzEgMS43NTcgMi42MzIgNC41MDFsMy45NTMgNi44NDhBNS40NTQgNS40NTQgMCAwIDEgMTIgNi41NDVoMTAuNjkxQTEyIDEyIDAgMCAwIDEyIDB6TTEuOTMxIDUuNDdBMTEuOTQzIDExLjk0MyAwIDAgMCAwIDEyYzAgNi4wMTIgNC40MiAxMC45OTEgMTAuMTg5IDExLjg2NGwzLjk1My02Ljg0N2E1LjQ1IDUuNDUgMCAwIDEtNi44NjUtMi4yOXptMTMuMzQyIDIuMTY2YTUuNDQ2IDUuNDQ2IDAgMCAxIDEuNDUgNy4wOWwuMDAyLjAwMWgtLjAwMmwtNS4zNDQgOS4yNTdjLjIwNi4wMS40MTMuMDE2LjYyMS4wMTYgNi42MjcgMCAxMi01LjM3MyAxMi0xMiAwLTEuNTQtLjI5LTMuMDExLS44MTgtNC4zNjR6TTEyIDE2LjM2NGE0LjM2NCA0LjM2NCAwIDEgMSAwLTguNzI4IDQuMzY0IDQuMzY0IDAgMCAxIDAgOC43MjhaIi8%2BPC9zdmc%2B)\
![Firefox Add-ons users (light)](https://img.shields.io/amo/users/cyberpunk-2077-light@avi12.com?color=white&label=Firefox%20Add-ons%20users%20%28light%29&style=flat-square&logo=firefoxbrowser)\
![Chrome Web Store users (dark)](https://badgen.net/chrome-web-store/users/fdniepnomknkniipnhignpjmblobockh?label=Chrome%20Web%20Store%20users%20%28dark%29&icon=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyBmaWxsPSIjNDI4NUY0IiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMEM4LjIxIDAgNC44MzEgMS43NTcgMi42MzIgNC41MDFsMy45NTMgNi44NDhBNS40NTQgNS40NTQgMCAwIDEgMTIgNi41NDVoMTAuNjkxQTEyIDEyIDAgMCAwIDEyIDB6TTEuOTMxIDUuNDdBMTEuOTQzIDExLjk0MyAwIDAgMCAwIDEyYzAgNi4wMTIgNC40MiAxMC45OTEgMTAuMTg5IDExLjg2NGwzLjk1My02Ljg0N2E1LjQ1IDUuNDUgMCAwIDEtNi44NjUtMi4yOXptMTMuMzQyIDIuMTY2YTUuNDQ2IDUuNDQ2IDAgMCAxIDEuNDUgNy4wOWwuMDAyLjAwMWgtLjAwMmwtNS4zNDQgOS4yNTdjLjIwNi4wMS40MTMuMDE2LjYyMS4wMTYgNi42MjcgMCAxMi01LjM3MyAxMi0xMiAwLTEuNTQtLjI5LTMuMDExLS44MTgtNC4zNjR6TTEyIDE2LjM2NGE0LjM2NCA0LjM2NCAwIDEgMSAwLTguNzI4IDQuMzY0IDQuMzY0IDAgMCAxIDAgOC43MjhaIi8%2BPC9zdmc%2B)\
![Firefox Add-ons users (dark)](https://img.shields.io/amo/users/cyberpunk-2077-dark@avi12.com?color=white&label=Firefox%20Add-ons%20users%20%28dark%29&style=flat-square&logo=firefoxbrowser)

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

A theme has no code: each package's `wxt.config.ts` manifest is the whole theme (colours, tints, images) and `public/images/` holds the frame pictures, and `shared/new-tab-background-chrome.png` (2730x1536) and `shared/new-tab-background-firefox.png` (4K) are the new tab pictures both themes copy into their build, per browser (Chromium rejects a theme image whose decoded size (width x height x 4 bytes) exceeds 4096 x 4096 bytes, which is 16 MB decoded or about 4.19 megapixels, whatever the file size. At install, [`ImageSanitizer`](https://github.com/chromium/chromium/blob/ff5d2c210707c40033a0f573432b6b95b6648e7a/extensions/browser/image_sanitizer.cc#L25) passes that limit to [`ResizeImage`](https://github.com/chromium/chromium/blob/ff5d2c210707c40033a0f573432b6b95b6648e7a/services/data_decoder/image_decoder_impl.cc#L26-L52), which discards the image. Chrome and Edge therefore cannot get the 4K one).

## License

[Apache 2.0](LICENSE). Redistributions and derivative works must keep the copyright notice and the [NOTICE](NOTICE) file, which credits [Avi](https://avi12.com).

## Support

[GitHub Sponsors](https://github.com/sponsors/avi12) or [PayPal](https://www.paypal.com/paypalme/avi12).
