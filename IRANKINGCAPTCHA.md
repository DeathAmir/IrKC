# IranKingCaptcha

IranKingCaptcha is a single-file, client-side slider puzzle widget. The `IrKC.js` bundle includes its UI, CSS, SVG icons, the full Vazirmatn variable TTF, and the complete challenge-generation and local-checking flow. It does not send network requests and does not require a backend.

## Usage

```html
<div id="captcha"></div>
<script src="/assets/IrKC.js"></script>
<script>
  const captcha = IranKingCaptcha.render("#captcha", {
    onSuccess(result) {
      console.log("Completed locally:", result.verified);
    }
  });
</script>
```

That is all the setup required. The widget creates a new illustrated puzzle in Canvas whenever it opens or reloads. The user drags the piece with a mouse, touch screen, or pen. The widget checks the final position locally.

## Options

- `label`: checkbox label.
- `challenge`: challenge title.
- `success`: success label.
- `error`: failed-attempt message.
- `tolerance`: allowed position difference in canvas pixels; defaults to `7`.
- `onSuccess(result)`: called after a local match. The result is `{ verified: true, local: true, secure: false }`.
- `onError(error)`: called after a failed attempt.

## API

- `IranKingCaptcha.render(target, options)` creates and mounts the widget.
- `instance.reset()` clears the success state.
- `instance.destroy()` removes the widget.
- `instance.verified` indicates whether the local puzzle was completed.
- `IranKingCaptcha.version` exposes the bundle version.
- `IranKingCaptcha.fontLicense` exposes the embedded font license text.
- `IranKingCaptcha.api.mode` is `client-only`.

## Important security limitation

This build is intentionally 100% client-side. It is suitable for UI demos, low-stakes friction, offline pages, and casual bot deterrence. It is **not a secure CAPTCHA or proof of human identity**: a visitor controls their browser and can inspect or modify JavaScript, read the local answer, skip the check, or call the success callback directly. Obfuscation can make casual inspection harder, but cannot make client-side verification trustworthy. Do not use this as the only protection for login, registration, payments, forms with sensitive actions, or APIs.

## Font license

The bundled Vazirmatn v33.003 variable TTF is distributed under the SIL Open Font License 1.1. The full license text is included in the JavaScript bundle. Upstream: https://github.com/rastikerdar/vazirmatn

## Obfuscated single-file build

The repository includes a pinned `javascript-obfuscator` build and a GitHub Actions workflow. Every push changing `IrKC.js`, `package.json`, or the workflow triggers a build. Download the `IranKingCaptcha-obfuscated` artifact from the Actions run; it contains one ready-to-host file at `dist/IrKC.js`. You can also run the same build locally with:

```bash
npm install
npm run build:obf
```

Obfuscation only raises the effort required for casual source inspection. It does not make client-side verification secure.
