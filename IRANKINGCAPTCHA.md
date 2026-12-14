# IrKC

IrKC is a standalone browser CAPTCHA widget with embedded Vazirmatn, inline SVG icons, a custom SVG brand mark, and two presentation modes. Challenge creation and local matching run in the browser.

## Inline mode

Use this mode for forms, registration, comments, and a specific action on a page.

```html
<div id="captcha"></div>
<script src="/assets/IrKC.js"></script>
<script>
  const captcha = IrKC.render("#captcha", {
    mode: "inline",
    theme: "light",
    onSuccess(result) { console.log(result); }
  });
</script>
```

## Entry mode

Use this mode to show a full-screen verification overlay automatically when the page loads.

```html
<div id="captcha-entry"></div>
<script src="/assets/IrKC.js"></script>
<script>
  const entryCaptcha = IrKC.render("#captcha-entry", {
    mode: "entry",
    theme: "dark",
    onSuccess(result) { document.documentElement.dataset.verified = "true"; }
  });
</script>
```

## Options

- mode: inline (default) or entry.
- theme: light or dark.
- label, challenge, success, error: UI text.
- tolerance: allowed position difference in canvas pixels; defaults to 7.
- keyboard: keyboard slider controls; defaults to true.
- particles: success confetti; defaults to true.
- animationDuration: success display duration; defaults to 1800 ms.
- retryDelay: delay before refreshing a failed attempt; defaults to 850 ms.
- antiBot: enable basic interaction heuristics; defaults to true.
- minInteractionTime: minimum pointer-drag duration; defaults to 180 ms.
- minPointerSamples: minimum recorded pointer samples; defaults to 3.
- serverToken: optional server-issued session/challenge token passed to the verification hook.
- verify(payload): optional synchronous or asynchronous application callback. Return true or { verified: true } to accept; any other result rejects. The payload includes a challenge ID, server token, attempt number, local match flag, and interaction telemetry.
- onOpen(), onClose(): lifecycle callbacks.
- onAttempt(result): called for each attempt with local result and interaction telemetry.
- onSuccess(result): called after acceptance. Result includes verified, local, secure, serverValidated, attempts, duration, and interaction details.
- onError(error): called after a rejected attempt.

## API

- IrKC.render(target, options) creates and mounts the widget.
- instance.open(), instance.close(), instance.reset(), and instance.destroy() control the widget.
- instance.verified indicates that the current widget accepted the challenge.
- IrKC.version exposes the bundle version.
- IrKC.fontLicense exposes the embedded font license text.
- IrKC.api.modes lists available presentation modes.

## Security model

The built-in puzzle is generated and checked in the browser. Basic anti-bot heuristics (trusted pointer events, drag duration, pointer samples, and movement speed) only deter unsophisticated automation; they are not proof of a human and can be bypassed by a determined bot or modified browser.

The optional verify(payload) hook lets an application ask its backend for an additional decision, but it does not make the locally generated puzzle server-verifiable. For meaningful protection on login, registration, payments, or sensitive forms, the backend must issue a one-time challenge bound to a session, validate a server-held answer or signed proof, enforce expiry and replay protection, rate-limit attempts, and make the protected action conditional on that server response. Never trust instance.verified, onSuccess, or a client-supplied localMatch as authorization.

## Font and branding

Vazirmatn is embedded as Base64 in the JavaScript and applied with bold weight across the widget. Persian UI strings are Base64-encoded. The custom brand mark is available as IrKC-logo.svg; the widget also renders its mark inline.

## Accessibility and motion

The slider supports keyboard navigation and ARIA slider values. Reduced-motion preferences are respected. The success state displays the shield animation and a clear «تأیید شد» confirmation.

## Licenses

The bundled Vazirmatn variable TTF is distributed under the SIL Open Font License 1.1; the license text is included in the JavaScript bundle. Upstream: https://github.com/rastikerdar/vazirmatn

Lucide icon artwork is distributed under the ISC License. Project: https://lucide.dev/

## Obfuscated build

The repository includes a pinned javascript-obfuscator build and a GitHub Actions workflow. Download the IrKC-obfuscated artifact from Actions; it contains dist/IrKC.js. Build locally:

```bash
npm install
npm run build:obf
```

Obfuscation is not a security boundary.