# IranKingCaptcha

A standalone browser CAPTCHA bundle. The complete widget, styles, SVG icons, and the full Vazirmatn variable font (all weights) are embedded in `IrKC.js`. No React, jQuery, external CSS, font request, or icon CDN is required.

## Browser usage

```html
<div id="captcha"></div>
<script src="/assets/IrKC.js"></script>
<script>
  const captcha = IranKingCaptcha.render("#captcha", {
    create: "/captcha/create",
    verify: "/captcha/verify",
    onSuccess(token) {
      console.log("Verified:", token);
    }
  });
</script>
```

The `create` endpoint must return the original IrKC payload shape:

```json
{
  "data": {
    "background": { "type": "Buffer", "data": [/* PNG bytes */] },
    "slider": { "type": "Buffer", "data": [/* PNG bytes */] }
  }
}
```

The `verify` endpoint receives JSON with `response` and `trail`, and returns `{ "result": "success", "token": "..." }` only after server-side validation. Challenge generation and answer verification remain server-side; the browser bundle handles rendering, drag input, API requests, and token delivery.

## Options

- `create`: challenge URL or a function receiving the request init object.
- `verify`: verification URL or a function called as `verify(response, trail)`.
- `label`, `challenge`, `success`, `error`: UI strings.
- `credentials`: fetch credentials mode; defaults to `include`.
- `onSuccess(token)`, `onError(error)`: callbacks.

## JavaScript API

- `IranKingCaptcha.render(target, options)` mounts a widget.
- `instance.reset()` resets the visible verification state.
- `instance.destroy()` removes the widget.
- `instance.token` contains the token after successful verification.
- `IranKingCaptcha.version` exposes the bundle version.
- `IranKingCaptcha.fontLicense` exposes the embedded font license notice.

## Security

Do not compare slider position or validate answers only in client-side JavaScript. Keep the answer, session binding, expiry, replay protection, rate limits, and motion checks on the server. Use HTTPS and issue short-lived, single-use verification tokens.

## Font license

The bundled Vazirmatn v33.003 variable TTF is distributed under the SIL Open Font License 1.1. The full license text is included in the JavaScript bundle and exposed through `IranKingCaptcha.fontLicense`. Upstream: https://github.com/rastikerdar/vazirmatn
