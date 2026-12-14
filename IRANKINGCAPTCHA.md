# IrKC

IrKC is a single-file, client-side slider puzzle widget. The `IrKC.js` bundle includes its UI, CSS, inline Lucide SVG icons, the complete Vazirmatn variable TTF as an embedded Base64 data font, and local challenge generation and checking. It does not send network requests and does not require a backend.

## Usage

```html
<div id="captcha"></div>
<script src="/assets/IrKC.js"></script>
<script>
  const captcha = IrKC.render("#captcha", {
    theme: "light",
    particles: true,
    keyboard: true,
    onSuccess(result) {
      console.log("Completed locally:", result);
    }
  });
</script>
```

The previous `IranKingCaptcha` global remains available as a compatibility alias. New integrations should use `IrKC`.

## Options

- `theme`: `light` or `dark`.
- `label`: checkbox label.
- `challenge`: challenge title.
- `success`: success label.
- `error`: failed-attempt message.
- `tolerance`: allowed position difference in canvas pixels; defaults to `7`.
- `keyboard`: enable keyboard slider controls; defaults to `true`. Use Left/Right arrows to move, Shift + arrows for larger steps, Home/End to jump, and Enter to submit.
- `particles`: enable the success confetti; defaults to `true`.
- `animationDuration`: time in milliseconds before the success panel closes; defaults to `1250`.
- `retryDelay`: time in milliseconds before a failed challenge refreshes; defaults to `850`.
- `onOpen()`: called when the challenge opens.
- `onClose()`: called when the challenge closes.
- `onAttempt(result)`: called for each attempt with `{ attempt, success }`.
- `onSuccess(result)`: called after a local match. The result includes `{ verified: true, local: true, secure: false, attempts, duration }`.
- `onError(error)`: called after a failed attempt.

## Experience and accessibility

- Inline SVG icons use Lucide's 24 × 24 viewBox, 2px stroke, and rounded line caps and joins.
- Successful verification shows a shield-check animation, expanding rings, a glowing confirmation, and optional confetti.
- The checkbox gets an animated success state; failed attempts trigger a short shake animation.
- The slider supports keyboard interaction and exposes slider ARIA values.
- The widget respects `prefers-reduced-motion` and includes a dark theme.

## API

- `IrKC.render(target, options)` creates and mounts the widget.
- `instance.reset()` clears the success state.
- `instance.destroy()` removes the widget.
- `instance.verified` indicates whether the local puzzle was completed.
- `IrKC.version` exposes the bundle version.
- `IrKC.fontLicense` exposes the embedded font license text.
- `IrKC.api.mode` is `client-only`.

## Persian text and font

All Persian UI strings are stored as UTF-8 Base64 and decoded at runtime, so the obfuscator does not split or corrupt Persian characters. The font is embedded directly in the JavaScript as Base64 and loaded through a data URL. The widget does not depend on a locally installed Vazirmatn font or an external font request. The embedded font is applied to all widget descendants.

## Important security limitation

This build is intentionally 100% client-side. It is suitable for UI demos, low-stakes friction, offline pages, and casual bot deterrence. It is **not a secure CAPTCHA or proof of human identity**: a visitor controls their browser and can inspect or modify JavaScript, read the local answer, skip the check, or call the success callback directly. Obfuscation can make casual inspection harder, but cannot make client-side verification trustworthy. Do not use this as the only protection for login, registration, payments, forms with sensitive actions, or APIs.

## Licenses

The bundled Vazirmatn variable TTF is distributed under the SIL Open Font License 1.1. The full license text is included in the JavaScript bundle. Upstream: https://github.com/rastikerdar/vazirmatn

Lucide icons are distributed under the ISC License. Project: https://lucide.dev/

## Obfuscated build

The repository includes a pinned `javascript-obfuscator` build and a GitHub Actions workflow. Every push changing `IrKC.js`, `package.json`, or the workflow triggers a build. Download the `IrKC-obfuscated` artifact from the Actions run; it contains one ready-to-host file at `dist/IrKC.js`. Run locally with:

```bash
npm install
npm run build:obf
```

The build deliberately disables the obfuscator's string-array and split-string transforms. Persian strings are already Base64-encoded in the source and decoded safely by the widget. Obfuscation is not a security boundary.
