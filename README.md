<div align="center">

# ✦ Toolglass

Every link and how-to is in [RESOURCES-AND-GUIDE.md](RESOURCES-AND-GUIDE.md).

**42 free tools that run entirely in your browser, for developers and everyone else. Nothing you paste or open is uploaded.**

An open-source alternative to upload-first sites like iLovePDF, TinyPNG, jwt.io and online converters. Use it online, or run your own copy with one command:

```bash
docker run -d -p 8080:8080 ghcr.io/ajithakdev/toolglass
```

[![License: MIT](https://img.shields.io/badge/License-MIT-blueviolet.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-149eca.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6.svg)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg)](https://vitejs.dev)
[![CI/CD](https://github.com/ajithakdev/toolglass/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/ajithakdev/toolglass/actions/workflows/ci-cd.yml)

🔗 **Try it live:** [toolglass.ajithakdev.com](https://toolglass.ajithakdev.com/)

</div>

---

Toolglass started because we were tired of ad-heavy websites for small jobs like decoding a JWT, testing a regex, or compressing a photo. Many of those sites send what you paste to their servers.

Every Toolglass tool runs in your browser. There is no backend, no cookies, and no analytics, so an API secret, a token, or a private photo never leaves your device. It installs as an app and keeps working offline after the first visit.

There are tools for everyday jobs (word counter, unit converter, image compressor, screen recorder, world clock, timers) and for developers (JSON, YAML, CSV, SQL, JWT, hashing, regex, subnets, an API client, and more).

---

## 🧰 Available Tools

| Category | Tools |
|---|---|
| **Generators** | • [Password Generator](https://toolglass.ajithakdev.com/tools/password) (CSPRNG, rejection-sampled, entropy meter, bulk up to 100 with .txt download)<br>• [UUID](https://toolglass.ajithakdev.com/tools/uuid) (bulk v4 and time-sorted v7 per RFC 9562, plus an inspector that decodes version and v7 timestamp)<br>• [NanoID](https://toolglass.ajithakdev.com/tools/nanoid) (URL-safe compact IDs)<br>• [Mongo ObjectId](https://toolglass.ajithakdev.com/tools/objectid) (24-char BSON IDs with embedded timestamp)<br>• [QR Code](https://toolglass.ajithakdev.com/tools/qr) (Instant canvas/SVG generation & PNG download) |
| **Encoders & Decoders** | • [Base64](https://toolglass.ajithakdev.com/tools/base64) (Unicode-safe encode/decode)<br>• [URL Encoder](https://toolglass.ajithakdev.com/tools/url) (`encodeURIComponent`, with a batch mode for one URL per line)<br>• [JWT Decoder](https://toolglass.ajithakdev.com/tools/jwt-decode) (Header/payload breakdown & expiration badges) |
| **Converters & Formatters** | • [JSON Formatter](https://toolglass.ajithakdev.com/tools/json) (Beautify, minify, line and column errors, JSON Schema validation)<br>• [Color Converter](https://toolglass.ajithakdev.com/tools/color) (Hex ⇄ RGB ⇄ HSL with live alpha slider)<br>• [JSON to TypeScript](https://toolglass.ajithakdev.com/tools/json-to-ts) (Generates interfaces or types automatically) |
| **Security & Crypto** | • [Hash Generator](https://toolglass.ajithakdev.com/tools/hash) (text or files: SHA-1, SHA-2, SHA-3, and Keccak-256)<br>• [JWT Signer](https://toolglass.ajithakdev.com/tools/jwt) (HS256, RS256, ES256 signing and key pair generation) |
| **Everyday** | • [Word Counter](https://toolglass.ajithakdev.com/tools/word-counter) (words, characters, reading time, any language)<br>• [Text Diff](https://toolglass.ajithakdev.com/tools/text-diff) (line-by-line compare)<br>• [Notepad](https://toolglass.ajithakdev.com/tools/notepad) (autosaves in your browser)<br>• [Unit Converter](https://toolglass.ajithakdev.com/tools/unit-converter) (length, mass, temperature, storage, and more)<br>• [Percentage Calculator](https://toolglass.ajithakdev.com/tools/percentage) (percent of, percent change, add or remove)<br>• [World Clock](https://toolglass.ajithakdev.com/tools/world-clock) (time zones side by side)<br>• [Stopwatch & Timer](https://toolglass.ajithakdev.com/tools/timer) (laps, countdown, pomodoro) |
| **Images & Media** | • [Image Compressor](https://toolglass.ajithakdev.com/tools/image-compress) (WebP, JPEG, PNG, AVIF, resize, strips EXIF)<br>• [Screen Recorder](https://toolglass.ajithakdev.com/tools/screen-recorder) (screen, window, or tab, optional mic) |
| **Developer Utilities** | • [CSV ⇄ JSON ⇄ SQL](https://toolglass.ajithakdev.com/tools/csv-json)<br>• [YAML ⇄ TOML ⇄ JSON](https://toolglass.ajithakdev.com/tools/yaml-toml)<br>• [SQL Formatter](https://toolglass.ajithakdev.com/tools/sql-format)<br>• [JSON to Zod](https://toolglass.ajithakdev.com/tools/json-to-zod)<br>• [Number Base Converter](https://toolglass.ajithakdev.com/tools/number-base) (BigInt, bit toggles, two's complement)<br>• [HTML Entities](https://toolglass.ajithakdev.com/tools/html-entities)<br>• [List Transformer](https://toolglass.ajithakdev.com/tools/list-transform) (dedupe, sort, SQL IN, JSON array)<br>• [Unicode Inspector](https://toolglass.ajithakdev.com/tools/unicode) (finds zero-width and bidi characters)<br>• [Keycode Inspector](https://toolglass.ajithakdev.com/tools/keycode)<br>• [HTTP Status Codes](https://toolglass.ajithakdev.com/tools/http-status)<br>• [MIME Types](https://toolglass.ajithakdev.com/tools/mime-types) (with magic-byte file check)<br>• [Subnet Calculator](https://toolglass.ajithakdev.com/tools/subnet) (IPv4 and IPv6)<br>• [User-Agent Parser](https://toolglass.ajithakdev.com/tools/user-agent) (browser, OS, device, and bots)<br>• [SEO Meta Generator](https://toolglass.ajithakdev.com/tools/seo-meta) (meta/OG tags, robots.txt, sitemap.xml) |
| **API & Networking** | • [API Tester](https://toolglass.ajithakdev.com/tools/api-tester) (In-browser HTTP client with cURL import and sanitized headers) |
| **Utilities** | • [Timestamp Converter](https://toolglass.ajithakdev.com/tools/timestamp) (Unix epoch ⇄ ISO 8601 ⇄ relative time & batch mode)<br>• [Regex Tester](https://toolglass.ajithakdev.com/tools/regex) (Real-time regex engine with visual match highlights)<br>• [Markdown Preview](https://toolglass.ajithakdev.com/tools/markdown) (Live GitHub-flavored preview with DOMPurify sanitization) |

---

## 💡 Key Principles

1. **Zero Network Calls:** Apart from requests you send yourself in the API Tester, everything executes on the client thread using standard Web APIs (`crypto.subtle`, `crypto.getRandomValues`, `DOMParser`).
2. **Cryptographic Rigor:** Randomness is strictly backed by CSPRNG with rejection sampling to eliminate modulo bias. We never use `Math.random()`.
3. **Instant Keyboard Navigation:** Hit `⌘K` or `Ctrl+K` anywhere to open the command palette and jump between tools without taking your hands off the keyboard.
4. **Shareable State:** Key tool configurations sync to URL query params (debounced) so you can bookmark or share exact settings with teammates.
5. **No Bloat:** Every tool is code-split via dynamic `React.lazy()` imports. Tools load on demand, so opening one tool does not download the others.

---

## 🐳 Self-host with Docker

The image is the static site served by unprivileged nginx, about 60 MB, for `amd64` and `arm64` (Raspberry Pi works). It has no backend and makes no outgoing requests.

```bash
docker run -d --name toolglass -p 8080:8080 --restart unless-stopped ghcr.io/ajithakdev/toolglass
```

Open http://localhost:8080. With Docker Compose:

```yaml
services:
  toolglass:
    image: ghcr.io/ajithakdev/toolglass:latest
    ports:
      - "8080:8080"
    restart: unless-stopped
```

Tags: `latest`, each release (`1.3.0`) and each minor line (`1.3`). To build it yourself: `docker build -t toolglass .`. Serve it at the root of a domain or subdomain (`tools.example.com`); a sub-path like `example.com/tools/` is not supported yet. Installing it as an app and offline use need HTTPS, so put it behind your usual reverse proxy.

What it changes on your system: one container listening on the port you choose. It writes nothing to disk; tool data stays in each visitor's browser storage.

---

## 🛠️ Local Development

Toolglass uses standard modern frontend tooling (React 19, TypeScript, Vite, Vitest):

```bash
# Clone the repository
git clone https://github.com/ajithakdev/toolglass.git
cd toolglass

# Install dependencies
npm install

# Start local dev server with HMR
npm run dev
```

### Common Scripts

```bash
npm run dev            # Start local dev server at http://localhost:5173
npm run build          # Strict type-check (tsc -b) followed by production Vite build
npm run preview        # Preview production bundle locally
npm run lint           # Run ESLint across code and tests
npm test               # Run Vitest test suite once
npm run test:coverage  # Generate test coverage report
```

---

## 🗂️ Project Structure

```
src/
├── components/          # Reusable glass UI widgets (Buttons, Inputs, CommandPalette)
├── hooks/               # Custom hooks (useClipboard, useTheme, useUrlState)
├── pages/
│   ├── Landing.tsx      # Main dashboard with categorized tool grid
│   ├── ToolPage.tsx     # Dynamic lazy loader with ErrorBoundary & Suspense
│   └── NotFound.tsx     # Custom 404 page
├── tools/               # Self-contained tool modules
│   ├── catalog.ts       # Tool metadata: titles, categories, keywords
│   ├── registry.tsx     # Icons and lazy-loaded components per tool
│   └── <tool-name>/
│       ├── <Tool>Tool.tsx      # Main React UI component
│       ├── <tool>.ts           # Pure business logic / calculations
│       └── <tool>.test.ts(x)   # Unit and component tests
└── App.tsx              # Shell with global navigation and theme providers
```

---

## 🤝 Contributing

We love contributions! Toolglass was built to make contributing new utilities frictionless:

- Adding a new tool usually takes **one self-contained folder** under `src/tools/`, an entry in `src/tools/catalog.ts`, and its icon and component in `src/tools/registry.tsx`.
- Prefer native browser APIs. A few tools load a small library on their own page only (QR codes, Markdown, YAML/TOML), and any new dependency needs maintainer approval.
- Check out our **[Contributing Guide](.github/CONTRIBUTING.md)** for detailed step-by-step instructions.
- All contributors are expected to follow our **[Code of Conduct](CODE_OF_CONDUCT.md)**.
- See our **[Security Policy](SECURITY.md)** for responsible vulnerability disclosure.

---

## 💖 Support

Toolglass is free and stays free. If it saved you a trip to an ad-heavy converter site, a star, a follow on [GitHub](https://github.com/ajithakdev) or a bug report helps a lot. If you'd like to send a small thank-you:

<table>
  <tr>
    <td align="center" valign="top" width="280"><b>From anywhere</b><br /><br /><a href="https://ko-fi.com/ajithakdev"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support me on Ko-fi" /></a><br /><br /><sub>Card or PayPal on <a href="https://ko-fi.com/ajithakdev">ko-fi.com/ajithakdev</a></sub></td>
    <td align="center" valign="top" width="280"><b>In India, over UPI</b><br /><br /><img src="docs/images/upi-qr.svg" width="120" height="120" alt="UPI QR code for ajithakdev@sbi" /><br /><code>ajithakdev@sbi</code><br /><sub>Scan or paste into GPay, PhonePe or any UPI app</sub></td>
  </tr>
</table>

---

## 📄 License

Distributed under the [MIT License](LICENSE). Built with ✦ by [ajithakdev](https://github.com/ajithakdev).
