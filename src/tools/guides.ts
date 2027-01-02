// How-to steps and tool-specific questions shown under every tool, keyed by catalog slug.
// Plain data (no React). guides.test.ts checks every catalog slug has an entry.

export interface ToolGuide {
  steps: string[];
  faq: { q: string; a: string }[];
}

/** The tool's own questions, then the two every visitor asks. */
export function guideFaq(slug: string, title: string): ToolGuide['faq'] {
  const own = guides[slug]?.faq ?? [];
  const upload =
    slug === 'api-tester'
      ? { q: 'Does Toolglass see my requests or API keys?', a: 'No. Each request goes straight from your browser to the URL you enter. Toolglass has no server in between. Tokens and passwords are stripped from saved requests and history, and are kept only until you close the tab.' }
      : { q: `Is my data uploaded when I use ${title}?`, a: `No. ${title} runs in your browser, so what you type or open stays on your device. You can check in your browser's developer tools: the Network tab shows no requests to other servers while you use it.` };
  const offline = {
    q: 'Does it work offline?',
    a: 'Yes, after your first visit. Install Toolglass from your browser menu (or the Install button in Chrome and Edge) and the tools keep working without a connection.',
  };
  return [...own, upload, offline];
}

export const guides: Record<string, ToolGuide> = {
  'password': {
    steps: [
      'Set your desired password length with the \'Length\' slider and pick character sets using the \'Uppercase\', \'Lowercase\', \'Numbers\', and \'Symbols\' toggles.',
      'Adjust \'How many\' to generate multiple passwords at once if you need a batch.',
      'Click the copy icon in the output box or click \'Download .txt\' to save the list to a file.',
    ],
    faq: [
      {
        q: 'How long should a secure password be?',
        a: 'A length of at least 16 to 20 characters provides strong security against brute-force attacks. This generator defaults to 20 characters, giving about 130 bits of entropy when you include uppercase letters, lowercase letters, numbers, and symbols.',
      },
      {
        q: 'Can I generate multiple unique passwords at once?',
        a: 'Yes, move the \'How many\' slider to produce up to 100 distinct passwords. When you generate more than one, click \'Download .txt\' to save all of them to a plain text file.',
      },
    ],
  },
  'jwt': {
    steps: [
      'Select a signing algorithm such as \'HS256\', \'RS256\', or \'ES256\' at the top of the tool.',
      'Edit your JSON claims in \'Header\' and \'Payload\', then enter a secret or private key.',
      'Click \'Sign token\' to produce your signed JSON Web Token in the output box.',
    ],
    faq: [
      {
        q: 'What is the difference between HS256, RS256, and ES256?',
        a: 'HS256 uses a shared symmetric secret to sign and verify tokens. RS256 and ES256 use asymmetric key pairs, where a private key signs the token and a public key verifies it. RS256 relies on RSA keys, whereas ES256 uses smaller, faster elliptic curve P-256 keys.',
      },
      {
        q: 'How do I generate keys for asymmetric algorithms?',
        a: 'When you select \'RS256\' or \'ES256\', click the generate key pair button to create a matching PKCS#8 private key and public key directly in your browser.',
      },
    ],
  },
  'uuid': {
    steps: [
      'Choose either \'v4 random\' or \'v7 time-sorted\' from the \'UUID version\' selector.',
      'Adjust the \'Count\' slider to choose how many identifiers you want to generate.',
      'Copy the generated UUIDs from the output box or paste an existing UUID into \'Inspect a UUID\' to inspect it.',
    ],
    faq: [
      {
        q: 'When should I choose UUIDv7 over UUIDv4?',
        a: 'Choose UUIDv7 when storing identifiers in database primary keys or indexed columns, because its time-ordered prefix improves B-tree index locality and insert performance. Choose UUIDv4 when you need completely random identifiers without revealing creation timestamps.',
      },
      {
        q: 'Can this tool decode the creation time of a UUID?',
        a: 'Yes, paste any UUID into \'Inspect a UUID\'. If the identifier is a valid UUIDv7, the tool extracts its embedded 48-bit timestamp and displays the creation date in both UTC and local time.',
      },
    ],
  },
  'objectid': {
    steps: [
      'Use the \'Count\' slider to select how many MongoDB ObjectIds you want to generate.',
      'Click \'↻ Regenerate\' whenever you want to create a fresh batch of identifiers.',
      'Copy individual IDs or the entire list from the output box using the copy button.',
    ],
    faq: [
      {
        q: 'What information is contained in a MongoDB ObjectId?',
        a: 'A MongoDB ObjectId is a 24-character hexadecimal string representing 12 bytes. The first 4 bytes encode a Unix timestamp in seconds, the next 5 bytes represent a random machine and process identifier, and the final 3 bytes are an incrementing counter.',
      },
      {
        q: 'Are generated ObjectIds ordered?',
        a: 'Yes, because the leading 4 bytes store the Unix timestamp, ObjectIds generated over time naturally sort in rough chronological order.',
      },
    ],
  },
  'nanoid': {
    steps: [
      'Set the desired string length using the \'Length\' slider and how many IDs you need with \'Count\'.',
      'Customize the characters used in your IDs by editing the \'Alphabet\' field if needed.',
      'Copy your generated NanoIDs directly from the output box.',
    ],
    faq: [
      {
        q: 'Why use NanoID instead of UUID?',
        a: 'NanoID is more compact and URL-friendly than standard UUIDs because it uses a larger 64-character alphabet containing letters, numbers, hyphens, and underscores. At 21 characters, it provides collision resistance comparable to a 36-character UUIDv4 while saving space.',
      },
      {
        q: 'Can I use a custom alphabet?',
        a: 'Yes, enter any set of characters into the \'Alphabet\' field. The generator automatically ignores duplicate characters and samples uniformly across your custom alphabet.',
      },
    ],
  },
  'hash': {
    steps: [
      'Select \'Text\' or \'File\' under \'Input type\' depending on what you want to hash.',
      'Enter your text and select an algorithm button, or drop a file into the box.',
      'Copy the computed cryptographic digest from the output area using the copy button.',
    ],
    faq: [
      {
        q: 'Which hash algorithm should I use to verify downloads?',
        a: 'Most software publishers provide SHA-256 checksums to verify downloads. In \'File\' mode, Toolglass computes SHA-256 and every other supported algorithm at once so you can compare digests immediately.',
      },
      {
        q: 'What is the maximum file size I can hash?',
        a: 'The file mode supports files up to 1 GB. Hashing runs in your browser\'s memory, so larger files are refused to keep the tab stable.',
      },
    ],
  },
  'base64': {
    steps: [
      'Choose either \'Encode\' or \'Decode\' using the mode buttons at the top.',
      'Type or paste your string into the \'Input\' text area.',
      'Click \'Run\' to process the text and copy the output from the result box.',
    ],
    faq: [
      {
        q: 'Does this tool handle UTF-8 and special Unicode characters?',
        a: 'Yes, the encoder safely converts multi-byte Unicode strings into UTF-8 byte sequences before encoding, avoiding character corruption errors common in standard browser atob and btoa implementations.',
      },
      {
        q: 'Why does Base64 output end with equals signs?',
        a: 'Base64 encodes data in 6-bit chunks, grouping three 8-bit bytes into four characters. When the input byte count is not divisible by three, equals signs are appended as padding characters to complete the final group.',
      },
    ],
  },
  'timestamp': {
    steps: [
      'Select the \'Convert\' tab and enter a Unix timestamp or date string into \'Input Timestamp or Date\'.',
      'Click \'Now\' if you want to quickly populate the input with the current Unix timestamp.',
      'Read and copy converted values under \'Raw Unix Timestamps\', \'Standard UTC Formats\', or \'Localized Dates\'.',
    ],
    faq: [
      {
        q: 'Does this tool support timestamps in milliseconds?',
        a: 'Yes, the smart parser automatically detects whether an entered integer represents seconds or milliseconds based on its digit count, and formats both variants in the results.',
      },
      {
        q: 'What other modes are available besides single conversions?',
        a: 'You can switch tabs to \'Batch\' to extract timestamps from logs, \'Diff\' to calculate time spans and date offsets, or \'Cron\' to inspect cron schedules and upcoming run times.',
      },
    ],
  },
  'json': {
    steps: [
      'Paste or type your JSON code into the \'JSON Input\' area.',
      'Click \'Beautify\' to indent the structure with two spaces or \'Minify\' to remove whitespace.',
      'Copy the formatted JSON from the output box or check error messages for exact syntax error locations.',
    ],
    faq: [
      {
        q: 'How does the tool help find syntax errors in invalid JSON?',
        a: 'When parsing fails, the tool analyzes the error position and highlights the exact line and column number where the syntax error occurred.',
      },
      {
        q: 'Can I validate JSON against a JSON Schema?',
        a: 'Yes, paste your schema into \'JSON Schema (optional)\' and click \'Validate against schema\'. The tool checks keywords like type, properties, required, items, enum, min, and max.',
      },
    ],
  },
  'jwt-decode': {
    steps: [
      'Paste an encoded JSON Web Token into the \'JWT String\' field.',
      'View the automatically decoded JSON structures in the \'Header\' and \'Payload\' sections below.',
      'Check the status badge next to \'Payload\' to see if the token is valid or expired.',
    ],
    faq: [
      {
        q: 'Does this tool verify the cryptographic signature of the token?',
        a: 'No, this decoder inspects the token structure and decodes the Base64URL header and payload without signature verification. To sign or verify tokens with keys, use the JWT Generator tool.',
      },
      {
        q: 'How does the tool determine if a token is expired?',
        a: 'If the payload contains an exp numeric date claim, the tool compares that timestamp against current system time and displays an EXPIRED or VALID badge.',
      },
    ],
  },
  'url': {
    steps: [
      'Choose either \'Encode\' or \'Decode\' using the mode buttons at the top.',
      'Paste your text or URL query into the \'Input\' text area.',
      'Enable \'Batch (one per line)\' if you have multiple lines, then copy the converted result.',
    ],
    faq: [
      {
        q: 'When should I encode URL components?',
        a: 'Encode URL query parameters whenever they contain spaces, slashes, ampersands, question marks, or non-ASCII characters. This prevents query parameters from breaking the URL structure or being misinterpreted by web servers.',
      },
      {
        q: 'What is the difference between single and batch mode?',
        a: 'Single mode converts the entire input as one continuous string. Toggling \'Batch (one per line)\' splits your input by line and encodes or decodes each line independently.',
      },
    ],
  },
  'color': {
    steps: [
      'Type or paste any color string into \'Any Color Format (Hex, RGB, HSL, Named)\'.',
      'Alternatively, click the color swatch icon to choose a shade visually with your system color picker.',
      'Copy the converted \'HEX\', \'RGB\', or \'HSL\' values from their respective output rows.',
    ],
    faq: [
      {
        q: 'Which color input formats can I enter?',
        a: 'You can enter 3-digit and 6-digit hex codes, RGB or RGBA strings, HSL or HSLA strings, or standard CSS named colors such as coral or dodgerblue.',
      },
      {
        q: 'Can I preview lighter and darker shades of my chosen color?',
        a: 'Yes, whenever you enter a valid color, the \'Similar shades\' palette displays five lightness variations that you can click to inspect immediately.',
      },
    ],
  },
  'regex': {
    steps: [
      'Enter your pattern into \'Regular Expression\' and configure options like \'Global (g)\' with the flag toggles.',
      'Type or paste your sample text into the \'Test String\' area.',
      'Review your highlighted matches in real time and inspect match indexes and capture groups in the table.',
    ],
    faq: [
      {
        q: 'Which regular expression flavor does this tester use?',
        a: 'This tool runs native JavaScript regular expressions supported by your browser engine, including named capture groups, lookahead and lookbehind assertions, and standard flags.',
      },
      {
        q: 'What happens if I enter an invalid regular expression pattern?',
        a: 'If your pattern has a syntax error, the tool displays the engine error message directly below the \'Regular Expression\' field without crashing the page.',
      },
    ],
  },
  'json-to-ts': {
    steps: [
      'Paste a sample JSON payload or object into the \'JSON Input\' text area.',
      'Set the top-level type name in \'Root interface name\'.',
      'Toggle \'Use interface (instead of type)\' to switch between interface and type definitions, then copy the TypeScript code.',
    ],
    faq: [
      {
        q: 'How does the converter handle nested objects and arrays?',
        a: 'Nested JSON objects are automatically extracted into separate, cleanly named PascalCase interfaces or types, and array element types are inferred from array contents.',
      },
      {
        q: 'Can I generate TypeScript types instead of interfaces?',
        a: 'Yes, turn off \'Use interface (instead of type)\' to generate TypeScript type aliases instead of interface declarations.',
      },
    ],
  },
  'api-tester': {
    steps: [
      'Select an HTTP verb from \'Method\' and enter your endpoint address into the \'URL\' field.',
      'Configure request parameters, headers, authentication, or payload using the \'Params\', \'Auth\', \'Headers\', or \'Body\' tabs.',
      'Click \'Send\' to dispatch the request directly from your browser and view the response status, latency, and body.',
    ],
    faq: [
      {
        q: 'Can I import requests from a cURL command?',
        a: 'Yes, paste your command into \'Paste a cURL command to fill the request\'. The tool automatically parses the method, URL, headers, and body into the interface.',
      },
      {
        q: 'Why do some requests fail with CORS errors?',
        a: 'Because requests are sent directly from your browser without an intermediary proxy server, target servers must include appropriate Cross-Origin Resource Sharing (CORS) headers allowing browser access.',
      },
    ],
  },
  'qr': {
    steps: [
      'Enter your URL or text string into the \'Text or URL\' field.',
      'Choose your desired resilience level from the \'Error Correction Level\' dropdown.',
      'Click \'Download PNG\' or \'Download SVG\' to save your generated QR code image.',
    ],
    faq: [
      {
        q: 'What error correction level should I choose?',
        a: 'Medium is ideal for standard links and on-screen scanning. Choose Quartile or High if you plan to print the code on rough materials, outdoors, or in environments where the code might become partially scratched or obscured.',
      },
      {
        q: 'Should I download PNG or SVG?',
        a: 'Download PNG for digital use on web pages, emails, or slides. Choose SVG for high-resolution print designs, signs, or merchandise, because vector SVG files scale infinitely without pixelation.',
      },
    ],
  },
  'markdown': {
    steps: [
      'Type or paste your Markdown content into the \'Markdown Input\' pane on the left.',
      'Review the live formatted rendering in the \'HTML Preview\' pane on the right.',
      'Click \'Copy HTML\' to copy the markup, \'Download\' to save an HTML file, or \'PDF / Print\' to print.',
    ],
    faq: [
      {
        q: 'Does the preview render images from external URLs?',
        a: 'The on-screen preview and print view disable remote images for privacy, but \'Copy HTML\' and \'Download\' preserve full remote image links in the generated markup.',
      },
      {
        q: 'Can I export my rendered document as a PDF?',
        a: 'Yes, click \'PDF / Print\' to open the document in a dedicated print window, then select Save as PDF from your browser print destination options.',
      },
    ],
  },
  'chmod': {
    steps: [
      'Click a button under \'Common Security Presets\' or check individual boxes inside the \'Permission Matrix\'.',
      'Enter an octal value directly into \'Octal Notation\' or enter your file name under \'Target name:\'.',
      'Copy the calculated octal value, symbolic representation, or generated chmod shell command.',
    ],
    faq: [
      {
        q: 'What is the difference between octal and symbolic permission modes?',
        a: 'Octal notation uses a three-digit or four-digit number where read equals 4, write equals 2, and execute equals 1. Symbolic notation represents permissions as letters like rwxr-xr-x to show access rights for user, group, and others.',
      },
      {
        q: 'What do the special bits do?',
        a: 'Setuid runs files with owner privileges, Setgid inherits group permissions, and the Sticky Bit prevents users from deleting other users\' files in shared directories like /tmp.',
      },
    ],
  },
  'case-converter': {
    steps: [
      'Type or paste your text into the input textarea.',
      'Switch between \'All Formats\' for single strings and \'Batch Multi-Line\' for multi-line lists.',
      'Click the copy icon next to any converted casing format to copy the result.',
    ],
    faq: [
      {
        q: 'Which casing format should I use for URL slugs?',
        a: 'Use \'URL Slug\' or \'kebab-case\'. The \'URL Slug\' option converts text to lowercase, normalizes accented Unicode characters, removes special symbols, and joins words with hyphens for clean web addresses.',
      },
      {
        q: 'Can I convert multiple lines of text at the same time?',
        a: 'Yes, click \'Batch Multi-Line\', select your desired target casing format from the dropdown, and each line in your input will be converted independently.',
      },
    ],
  },
  'word-counter': {
    steps: [
      'Type or paste your document into the \'Your text\' text area.',
      'Inspect the live counters for \'Words\', \'Characters\', \'Without spaces\', \'Sentences\', and \'Paragraphs\'.',
      'Check the estimated \'Reading time\' and \'Speaking time\' tiles to gauge your content length.',
    ],
    faq: [
      {
        q: 'How are reading time and speaking time calculated?',
        a: 'Reading time is estimated at 238 words per minute, the average silent reading pace for adults. Speaking time uses 150 words per minute, a typical pace for talks.',
      },
      {
        q: 'Does this word counter support languages other than English?',
        a: 'Yes, the counter uses standard internationalization segmenter APIs built into modern browsers to accurately separate words and sentences across different languages and scripts.',
      },
    ],
  },
  'text-diff': {
    steps: [
      'Paste your source text into \'Original\' and your modified text into \'Changed\'.',
      'View the line-by-line comparison below, where added lines are highlighted in green and removed lines in red.',
      'Check the summary line above the diff to see total added and removed line counts.',
    ],
    faq: [
      {
        q: 'What algorithm does this tool use to compare text?',
        a: 'The tool computes diffs using a longest common subsequence line-comparison algorithm that identifies exact line insertions, deletions, and unchanged segments.',
      },
      {
        q: 'Is there a limit on how much text I can compare?',
        a: 'Yes, to prevent browser freezes, comparisons are capped if the matrix between compared lines becomes excessively large. If you see a warning, compare smaller sections of your files.',
      },
    ],
  },
  'notepad': {
    steps: [
      'Type or paste your text directly into the \'Note\' box.',
      'Check the live word and character count displayed above the note as your text autosaves in the browser.',
      'Click \'Download .txt\' to save a plain text file to your computer.',
    ],
    faq: [
      {
        q: 'Where are my notes saved?',
        a: 'Your text is saved automatically to your browser\'s local storage after you stop typing. It stays available across browser sessions on the same device and profile until you click \'Clear\' or remove browser site data.',
      },
      {
        q: 'What happens if I close the tab or refresh the page?',
        a: 'The tool reloads your saved text from local storage as soon as you reopen the page. You do not need to press a save button before closing the tab.',
      },
    ],
  },
  'unit-converter': {
    steps: [
      'Choose a category from the \'Measure\' dropdown menu.',
      'Enter a number into the \'Value\' field and pick your starting unit under \'From\'.',
      'Select your target unit under \'To\' to see the result in \'Converted value\'.',
    ],
    faq: [
      {
        q: 'How do temperature conversions handle negative values?',
        a: 'You can type negative numbers directly into the \'Value\' field. The calculator converts between Celsius, Fahrenheit, and Kelvin using exact temperature formulas rather than simple multiplication factors.',
      },
      {
        q: 'What is the difference between US and UK gallons?',
        a: 'Under \'Volume\', select \'Gallon (US)\' for 3.785 litres or \'Gallon (UK)\' for the Imperial gallon equal to 4.546 litres. You can also use \'Swap units\' to switch between them quickly.',
      },
    ],
  },
  'percentage': {
    steps: [
      'Find the calculation card that matches the percentage question you want to answer.',
      'Enter your numbers into the two input fields for that row.',
      'Read the calculated answer instantly in the result box at the bottom of the card.',
    ],
    faq: [
      {
        q: 'How do I calculate a discount or subtract a percentage?',
        a: 'Use the \'Add or remove a percentage (use - to remove)\' calculator and enter a negative number in the \'Percent\' field. For example, entering -20 in \'Percent\' takes 20% off the \'Value\'.',
      },
      {
        q: 'How does the percent change calculator show increases and decreases?',
        a: 'Under \'Percent change from X to Y\', enter your original number in \'From\' and the new number in \'To\'. The calculator adds a plus sign for increases and a minus sign for decreases.',
      },
    ],
  },
  'world-clock': {
    steps: [
      'Select a city or region from \'Add a time zone\' to add it to your list.',
      'View the current live time, date, and UTC offset for each location side by side.',
      'Pick a future or past date and time in \'Compare a moment (your time)\' to convert across all zones.',
    ],
    faq: [
      {
        q: 'How do I return to live time after comparing a specific date?',
        a: 'Click the \'Back to now\' button that appears next to the date input. The clocks will immediately resume ticking once every second based on your system clock.',
      },
      {
        q: 'Are daylight saving time adjustments included automatically?',
        a: 'Yes. All times use your browser\'s built-in internationalization database, which accounts for historical, current, and scheduled daylight saving time changes for every time zone.',
      },
    ],
  },
  'timer': {
    steps: [
      'Choose \'Stopwatch\', \'Timer\', or \'Pomodoro\' from the mode selector at the top.',
      'Set your duration in \'Minutes\' if you chose the countdown timer.',
      'Click \'Start\' to begin the countdown or stopwatch, and click \'Pause\' whenever you need a break.',
    ],
    faq: [
      {
        q: 'How does the Pomodoro timer work?',
        a: 'In \'Pomodoro\' mode, the timer alternates between 25-minute focus intervals and 5-minute break intervals. An audio chime plays when each session ends, and the next session starts automatically while updating your completed round count.',
      },
      {
        q: 'Will the timer stay accurate if I switch browser tabs?',
        a: 'Yes. The timer measures elapsed time by comparing high-resolution timestamps from performance.now rather than counting interval ticks, so it does not drift when background tabs are throttled.',
      },
    ],
  },
  'image-compress': {
    steps: [
      'Click \'Drop an image here, or click to choose one\' to open your photo.',
      'Select your desired output format under \'Format\' and adjust the \'Quality\' slider.',
      'Click \'Download\' to save the compressed image file to your device.',
    ],
    faq: [
      {
        q: 'Does compressing an image remove sensitive EXIF metadata?',
        a: 'Yes. The tool re-encodes your image through an HTML canvas, which automatically strips embedded metadata including GPS coordinates, camera model, and capture timestamps while preserving correct orientation.',
      },
      {
        q: 'Which format gives the smallest file size?',
        a: 'Choosing \'AVIF\' or \'WebP\' generally produces significantly smaller file sizes than \'JPEG\' at comparable visual quality. Use \'PNG (lossless)\' only when you need pixel-perfect fidelity without compression artifacts.',
      },
    ],
  },
  'screen-recorder': {
    steps: [
      'Turn on \'Include microphone\' if you want to record your voice alongside screen audio.',
      'Click \'Start recording\' and choose whether to share an entire screen, window, or browser tab.',
      'Click \'Stop recording\' when finished, preview your video, and click the Download button to save it (.mp4 where your browser supports it, otherwise .webm).',
    ],
    faq: [
      {
        q: 'Can I record system audio and microphone at the same time?',
        a: 'Only one audio track is recorded. With \'Include microphone\' on, your microphone is recorded. With it off, the tool records tab or system audio if you chose to share it in the browser dialog.',
      },
      {
        q: 'Why does screen recording not work on mobile phones?',
        a: 'Mobile browsers on iOS and Android do not support the Screen Capture API (getDisplayMedia). You must use a desktop browser such as Chrome, Edge, Firefox, or Safari on a computer.',
      },
    ],
  },
  'csv-json': {
    steps: [
      'Select your conversion mode such as \'CSV → JSON\' or \'JSON → CSV\' from the top bar.',
      'Paste your data into the input box on the left.',
      'Copy your formatted output from the \'Result\' box on the right.',
    ],
    faq: [
      {
        q: 'Which CSV delimiters are supported?',
        a: 'The parser automatically sniffs the delimiter from your first line, supporting commas, semicolons, tabs, and pipes. It also supports RFC 4180 rules including quoted strings and newlines inside quotes.',
      },
      {
        q: 'How does the tool handle data types when converting CSV to JSON?',
        a: 'When \'Detect numbers, booleans, and empty as null\' is enabled, numeric and boolean strings are converted to native JSON numbers and booleans, and empty fields become null. Leading zeroes are preserved as strings.',
      },
    ],
  },
  'yaml-toml': {
    steps: [
      'Choose your source format under \'From\' and your target format under \'To\'.',
      'Paste your configuration text into the left editor box.',
      'Copy the converted configuration from the right editor box.',
    ],
    faq: [
      {
        q: 'What happens if my YAML or TOML input contains syntax errors?',
        a: 'The tool validates your input immediately and shows the parser\'s error message next to the input. The result pane updates as soon as the syntax error is corrected.',
      },
      {
        q: 'Are comments preserved when converting between YAML and TOML?',
        a: 'No. Converting between configuration formats parses the data into an intermediate JavaScript object model, which discards comments and custom formatting during output generation.',
      },
    ],
  },
  'sql-format': {
    steps: [
      'Paste your raw SQL query into the \'SQL\' box on the left.',
      'Choose your preferred capitalization under \'Keyword case\' and spacing under \'Indent\'.',
      'Copy the beautified query from the \'Formatted\' box on the right.',
    ],
    faq: [
      {
        q: 'Which SQL dialects does this formatter support?',
        a: 'It has no dialect-specific rules. It formats common SQL (clauses, joins, subqueries) that PostgreSQL, MySQL, SQLite and SQL Server share, so there is nothing to configure.',
      },
      {
        q: 'How does the tool format subqueries and long lists of columns?',
        a: 'Subqueries are indented within parentheses according to your \'Indent\' setting, and selected columns as well as major clauses like WHERE, GROUP BY, and ORDER BY receive their own lines.',
      },
    ],
  },
  'http-status': {
    steps: [
      'Type a status code number, category, or keyword into the \'Search\' input field.',
      'Browse the matching status codes grouped by response class from 1xx to 5xx.',
      'Click the copy icon next to any code to copy its number and official title.',
    ],
    faq: [
      {
        q: 'What is the difference between 4xx and 5xx status codes?',
        a: 'The 4xx class indicates client errors, meaning the request had invalid syntax or requested an unauthorized resource, while 5xx codes indicate server errors where the server failed to fulfill an apparently valid request.',
      },
      {
        q: 'What is the difference between 301 and 302 redirects?',
        a: 'A 301 Moved Permanently code instructs clients and search engines to cache the redirect and update links, whereas 302 Found indicates a temporary redirect where clients should continue using the original URL.',
      },
    ],
  },
  'number-base': {
    steps: [
      'Type a number into any base field, such as \'Decimal (base 10)\' or \'Hex (base 16)\'.',
      'Select your desired width under \'Bit width\' and toggle \'Signed (two\'s complement)\' if needed.',
      'Click any individual bit in the grid to flip its value and inspect the updated representations.',
    ],
    faq: [
      {
        q: 'How does two\'s complement signed mode work?',
        a: 'When \'Signed (two\'s complement)\' is checked, the most significant bit acts as the sign bit. Negative numbers are stored by flipping all bits of the positive value and adding one, so -1 in 8-bit is 11111111.',
      },
      {
        q: 'Does the calculator support large numbers exceeding standard JavaScript integers?',
        a: 'Yes. All calculations are performed using native BigInt integers, allowing arbitrary precision numbers that exceed the 53-bit limit of standard JavaScript Number types.',
      },
    ],
  },
  'html-entities': {
    steps: [
      'Choose \'Encode\' to escape raw text or \'Decode\' to convert entities back to normal characters.',
      'Select an entity format under \'Style\' using named, decimal, or hexadecimal notation.',
      'Paste your content into the input box to see your converted output in \'Result\'.',
    ],
    faq: [
      {
        q: 'What is the difference between named, decimal, and hex entities?',
        a: 'Named entities use human-readable keywords like &copy;, decimal entities use decimal Unicode character codes like &#169;, and hex entities use hexadecimal values like &#xA9;. All three render identically in web browsers.',
      },
      {
        q: 'When should I enable the \'Encode non-ASCII\' option?',
        a: 'Enable \'Encode non-ASCII\' when saving text files or HTML templates in environments that only support 7-bit ASCII, ensuring special characters like accented letters and copyright symbols do not get corrupted by character encoding mismatches.',
      },
    ],
  },
  'list-transform': {
    steps: [
      'Paste your items into the \'List\' text box.',
      'Choose your input delimiter in \'Split on\' and your desired format under \'Output as\'.',
      'Set your cleanup options like \'Duplicates\' and \'Sort\' to inspect the formatted output in \'Result\'.',
    ],
    faq: [
      {
        q: 'How do I prepare a list of values for a SQL query?',
        a: 'In the \'Output as\' dropdown, select \'SQL IN (\'a\', \'b\')\'. The tool automatically wraps each item in single quotes, separates them with commas, and encloses the result in parentheses.',
      },
      {
        q: 'What is the difference between \'Remove\' and \'Remove, ignore case\' for duplicates?',
        a: 'Selecting \'Remove\' performs an exact match so words with different capitalization are both kept. Selecting \'Remove, ignore case\' treats Apple and apple as identical, keeping only the first occurrence in the list.',
      },
    ],
  },
  'keycode': {
    steps: [
      'Press any key on your keyboard while viewing the page.',
      'View the large numeric code and key combination displayed in the center.',
      'Read the detailed values for \'event.key\', \'event.code\', and \'event.keyCode (deprecated)\', and click any value to copy it.',
    ],
    faq: [
      {
        q: 'Why is event.keyCode marked as deprecated?',
        a: 'The W3C specification deprecated keyCode because its numeric values varied inconsistently across different operating systems, browsers, and international keyboard layouts. Modern web applications should use event.key and event.code instead.',
      },
      {
        q: 'What is the difference between event.key and event.code?',
        a: 'The event.key property represents the printed character produced by the keypress taking modifier keys into account, whereas event.code identifies the physical key location on the keyboard regardless of layout.',
      },
    ],
  },
  'unicode': {
    steps: [
      'Paste your text into the \'Text\' field to inspect all characters.',
      'Check the warning banner to see if any hidden, zero-width, or look-alike characters were detected.',
      'Click \'Remove them\' to strip invisible characters and copy the sanitized string from \'Cleaned text\'.',
    ],
    faq: [
      {
        q: 'Which invisible characters does the cleaner detect and remove?',
        a: 'The tool flags zero-width spaces, soft hyphens, bidirectional override marks, and look-alike whitespace characters like non-breaking spaces. When cleaned, abnormal whitespace is converted to standard spaces and hidden formatting marks are deleted.',
      },
      {
        q: 'Are multi-person and modifier emoji sequences broken when cleaning text?',
        a: 'No. The cleaning logic specifically checks for zero-width joiners inside emoji sequences and variation selectors, ensuring compound emoji like family groups and skin tones stay intact.',
      },
    ],
  },
  'subnet': {
    steps: [
      'Enter an IP address with its CIDR prefix into \'IP address with prefix\'.',
      'Review calculated network details including \'Netmask\', \'Broadcast\', \'First usable\', and \'Usable addresses\'.',
      'Select a prefix under \'Split into smaller subnets\' to divide the block into smaller networks.',
    ],
    faq: [
      {
        q: 'Does this subnet calculator support IPv6 CIDR blocks?',
        a: 'Yes. You can enter IPv6 addresses like 2001:db8::/32, and the tool will calculate the network address, prefix length, host range, total address count, and type.',
      },
      {
        q: 'Why are the first and last addresses in an IPv4 subnet reserved?',
        a: 'In standard IPv4 networking, the lowest address represents the network identifier and the highest address is reserved for broadcast packets. Neither address can be assigned to an individual host device.',
      },
    ],
  },
  'mime-types': {
    steps: [
      'Type a file extension or media type into the \'Search\' box to look up its MIME definition.',
      'Choose a file under \'Or check a file\'s real type\' to inspect its true binary signature.',
      'Click the copy icon next to any matching entry to copy its MIME type string.',
    ],
    faq: [
      {
        q: 'What are magic bytes and how does file sniffing work?',
        a: 'Magic bytes are specific byte sequences located at fixed offsets at the beginning of a file that identify its true format. Checking magic bytes reveals the real file format even if the file extension has been renamed.',
      },
      {
        q: 'How much of a file is read when detecting its type?',
        a: 'The tool reads only the first 32 kilobytes of the selected file into memory, which is sufficient to match all supported binary file headers without processing the entire file.',
      },
    ],
  },
  'json-to-zod': {
    steps: [
      'Paste a sample JSON object or array into the \'JSON\' input box on the left.',
      'Enter your root interface name in \'Schema name\' and select \'Zod\' or \'Valibot\' under \'Library\'.',
      'Copy the generated schema definition and TypeScript types from the right-hand panel.',
    ],
    faq: [
      {
        q: 'How are optional fields handled when parsing arrays of objects?',
        a: 'When you provide an array of objects, the generator inspects every item. Any property key that appears in some objects but is omitted in others is automatically marked optional using .optional().',
      },
      {
        q: 'Can I generate schemas for Valibot instead of Zod?',
        a: 'Yes. Select \'Valibot\' under \'Library\' to generate v.object schemas, and v.InferOutput types instead of default Zod schemas.',
      },
    ],
  },
  'user-agent': {
    steps: [
      'View the parsed details of your current browser or paste any string into \'User-agent string\'.',
      'Review the detected \'Browser\', \'Version\', \'Engine\', \'Operating system\', \'Device\', and \'Bot\' status cards.',
      'Click \'Copy as JSON\' to export the structured analysis or click \'Use this browser\' to reset.',
    ],
    faq: [
      {
        q: 'Why does iPadOS sometimes appear as macOS in user-agent strings?',
        a: 'Modern iPadOS Safari requests desktop websites by default, sending a user-agent header identical to macOS Safari. Because the strings are identical, client-side parsers cannot distinguish an iPad in desktop mode from a Mac.',
      },
      {
        q: 'What are Client Hints and when are they displayed?',
        a: 'Client Hints are modern HTTP and JavaScript properties that provide structured browser brand and platform information. The tool displays a \'Client Hints (this browser)\' card whenever you open the page in Chromium-based browsers like Chrome or Edge.',
      },
    ],
  },
};
