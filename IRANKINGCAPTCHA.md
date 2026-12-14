# IranKingCaptcha

A standalone browser widget built from the IrKC slider CAPTCHA project. The browser bundle is `IrKC.js`; it has no React, jQuery, CSS, or icon CDN dependency.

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

The `verify` endpoint receives JSON with `response` and `trail`, and must return `{ "result": "success", "token": "..." }` only after server-side validation. The browser bundle does not generate or expose the answer; image generation and verification stay on the server.

## Options

- `create`: URL or function returning the challenge payload.
- `verify`: URL or function receiving `{method, headers, body}`.
- `label`, `challenge`, `success`, `error`: UI strings.
- `credentials`: fetch credentials mode; defaults to `include`.
- `fontBase64`: optional TTF base64 string for embedding a compatible Vazir/Vazirmatn font.
- `onSuccess(token)`, `onError(error)`: callbacks.

## API

- `IranKingCaptcha.render(target, options)` mounts a widget.
- `instance.reset()` resets the visible verification state.
- `instance.destroy()` removes the widget.
- `instance.version` exposes the bundle version.

## Important security note

Do not implement verification by comparing the slider position in client-side JavaScript. Keep the answer, session binding, expiry, replay protection, rate limits, and motion checks on the server. Use HTTPS and issue short-lived, single-use verification tokens.

## Font

The standalone bundle supports an embedded TTF through `fontBase64`. The current repository does not contain a Vazir TTF binary, so the build does not falsely ship an empty or substitute font payload. Add the licensed Vazir/Vazirmatn TTF as a build input and inject its base64 during release generation to make the font fully self-contained.
