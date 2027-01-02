# Changelog

All notable changes to Toolglass. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.4.1] - 2027-01-02

### Fixed
- Updated DOMPurify, which cleans the Markdown preview, to 3.5.0 for two security advisories. Toolglass does not use the option they affect.

## [1.4.0] - 2027-01-02

### Added
- Every tool page now has a short "How to use" (3 steps) and a Questions section, including whether your file is uploaded (it is not) and whether the tool works offline.
- Every page's HTML now holds its heading, text and links before any script runs (the tool itself still needs JavaScript), so search engines and slow connections see real content.

### Changed
- Every tool is now listed under "related tools" on at least one other tool page.
- Search result titles say what a tool does where its name alone did not, for example "UUID Generator" and "Unix Timestamp Converter".

### Fixed
- Text no longer re-wraps when the fonts arrive, and links to the tool list no longer go through a redirect.

## [1.3.0] - 2026-11-10

### Added
- Docker image for self-hosting: `docker run -p 8080:8080 ghcr.io/ajithakdev/toolglass`. Unprivileged nginx serving the static site, for amd64 and arm64, published to GHCR on every release.
- A "support it on Ko-fi" link in the Open source section of the About page, plus the UPI ID for India. It is a plain link, so no Ko-fi script loads.
- Support section in the README with Ko-fi and a UPI QR code.
- User-Agent Parser: paste a string to see the browser, version, engine, operating system, device, and whether it looks like a bot. Chromium also shows Client Hints for the current browser. Copy the result as JSON (#201, thanks @Dtzul04).

### Changed
- Page titles and search descriptions now say "free online, no upload" and name the site each tool replaces (for example "A private alternative to TinyPNG"). The image compressor no longer says "nothing is uploaded" twice.
- Dependency updates (framer-motion, js-yaml 5, lucide-react, marked, react-router-dom, smol-toml, vite, typescript-eslint, fast-uri, three, jsdom 31, vitest, eslint). The YAML/TOML converter works the same.

## [1.2.0] - 2026-11-10

### Added
- Tool sidebar on desktop: favorites, recent and every category one click away, and switching tools no longer blanks the page.

### Changed
- Home and About polish: even spacing under the header and between sections, category links as small pills with a "+N more" pill, "instead of" as a sticker board, a one-card request counter that shows at once, and an "At a glance" card on About.
- Home page is tools first: browse by category, a short 'instead of' list, and no more long scroll animation.
- About page is reorganised with a sticky contents list, grouped storage list, keyboard shortcuts, install and version info.
- Tool pages are reorganised: compact header, the tool next to the sidebar, related tools and the privacy note in a side column, flat sections instead of boxes inside boxes, and smaller inputs, buttons and results.
- The home page hero is half the height, with your recent, favorite or popular tools right under it.
- Header, content and footer share one 1440px width on every page, so nothing jumps when you move between pages.
- Tighter, denser layout on desktop: smaller headings, cards and spacing.
- Tool URLs stay clean while you work. Settings go into a link only when you press Share, so text you type no longer lands in browser history.
- Calmer layout on big screens: the content column is 1200px wide instead of 1600px, and page headings and section gaps are smaller on desktop. Phone layouts are unchanged.
- The "0 requests" status dot now pulses, so it reads as live. It stays still if your system asks for reduced motion.
- Every tool uses the same small copy button.
- The site now deploys once a week with each release (Sunday), not on every merge. Urgent fixes ship as a same-day patch release.

### Fixed
- The tool sidebar stays fully on screen while you scroll, and its scrollbar no longer shows arrow buttons at the ends.
- The sidebar scrollbar no longer runs into the panel's rounded corners.
- Tools are listed A to Z in each category.
- The theme switch is no longer cut off the right edge of the header on phones.
- Picking a short tool category no longer nudges the whole page sideways when the scrollbar disappears.
- Coming back to the home page no longer flashes the flat logo before the 3D glass appears.
- A flat sheet behind the white glass tile no longer peeks out at its edge.
- Pages load less JavaScript up front (161 KB to 131 KB gzipped): the About and Tools pages load on demand, and the animation code loads after the first paint (#141).
- Screen readers now follow the highlighted result in the command palette and hear how many tools match the search. Tab no longer gets stuck when the result list shrinks.
- The home page no longer freezes on devices without a graphics chip, including Google's PageSpeed test. The 3D glass background only starts on a real GPU; otherwise the logo poster stays. Lighthouse mobile performance went from 39 to 85 on a local build.
- Screen readers now name both inputs in the Color tool. The text box used to be read out as an unnamed edit field (#140, thanks @Dtzul04).
- Cron "next runs" in the Timestamp tool now match standard cron: day-of-month and day-of-week are ORed when both are set, 7 counts as Sunday, yearly and leap-day schedules show up, and bad fields like `abc` or `99` show an error instead of a schedule (#137).
- "Clear everything" on the About page now also clears Notepad text, World Clock zones and the API Tester's per-tab credentials (#139).
- Two quick pushes to `main` no longer cancel a site deploy partway through (#144).

### Security
- The Markdown preview no longer loads remote images, so a tracking pixel in pasted Markdown can't tell anyone you opened it. Copy and Download still keep the image links.
- The site now sends a Content-Security-Policy that blocks remote images, media and scripts on every page. The API Tester can still call any URL (#142).

## [1.1.1] - 2026-10-21

### Security
- Updated `js-yaml` from 4.1.0 to 4.3.2, which caps YAML merge sequences at 100 entries. A crafted YAML file pasted into the YAML/TOML converter can no longer hang the tab (#131).

## [1.1.0] - 2026-10-20

### Added
- 22 new tools, for 41 in total. Everyday: word counter, text diff, notepad, unit converter, percentage calculator, world clock, stopwatch and timer with pomodoro mode, image compressor (WebP, JPEG, PNG, AVIF, resize, EXIF location stripping), screen recorder.
- Developer: CSV, JSON and SQL INSERT conversion, YAML, TOML and JSON conversion, SQL formatter, JSON to Zod or Valibot, number base converter with bit view, HTML entities, list transformer, Unicode inspector, keycode inspector, HTTP status codes, MIME types with file signature check, IPv4/IPv6 subnet calculator.

### Changed
- JWT generator signs RS256 and ES256 as well as HS256, and generates key pairs (#127).
- JSON formatter shows the line and column of syntax errors and validates against a JSON Schema (#127).
- URL encoder has a batch mode (#127).
- Timestamp converter adds RFC 2822 and local ISO 8601 with offset (#127).
- Pages use up to 1600px of width (#129).

## [1.0.0] - 2026-10-20

### Added
- First release: 19 browser-only developer tools, installable as an offline PWA. Password, UUID, NanoID, ObjectId, QR and JWT generators; JSON formatter, JSON to TypeScript, Base64, URL encoder, JWT decoder, Markdown preview, text case and slug; hash generator and chmod calculator; regex tester, timestamp and cron, color converter, API tester.

[Unreleased]: https://github.com/ajithakdev/toolglass/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/ajithakdev/toolglass/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ajithakdev/toolglass/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/ajithakdev/toolglass/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/ajithakdev/toolglass/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ajithakdev/toolglass/releases/tag/v1.0.0
