# Sending the Claude token-map request from Make (`invalid escaped character`)

## Typical error

`invalid_request_error` … **invalid escaped character in string**

## Cause

The HTTP body **must be valid JSON**. Inside any JSON string value, `\` starts an escape sequence. Only these are legal: `\"`, `\\`, `\/`, `\b`, `\f`, `\n`, `\r`, `\t`, and `\u` + four hex digits.

If **intake or user text** contains a stray backslash, the payload breaks—for example:

- `commercial roofing \municipal roofing` → `\m` is **not** legal.
- `\extension roofing` → `\e` is **not** legal.
- `roofer \my dad was a roofer` → `\m` is **not** legal.

Users often insert `\` as a line break or separator (like old MS Word bullets). Inside JSON that's wrong unless you double the backslash (`\\`) or strip them.

## Fix (pick one)

1. **Data-side (fastest)**  
   Rewrite those fields so they use commas or real newlines, not `\` before letters:  
   `commercial roofing, municipal roofing, extension roofing`  
   `my grandpa was a roofer. my dad was a roofer. not enough…`

2. **Make sanitization (`Rn`-style)**  
   This repo generates `claude-starter-token-map.request.json` from **`scripts/write-claude-token-prompt.mjs`**. The helper **`Rn()`** emits Make merges that strip backslashes (`\` → space) **before** the text ends up inside the JSON payload. Ensure **every** intake field interpolated into `"system"` / `"messages"` uses the same sanitization—not only some fields—and that you aren't pasting intake into JSON by hand afterward.

3. **Structure-side (safest)**  
   Build `messages[].content` and `system` via Make's **native JSON/object tools** first, then stringify the entire body with **`JSON stringify`** (equivalent effect: all special characters get escaped correctly). Avoid assembling the Claude body as **one Plain Text blob** unless you escape user input programmatically every time.

## Quick sanity check before calling Anthropic

Parse the resolved body locally (same string Make sends):

- Node: `JSON.parse(body)`
- JSONLint / VS Code validation

If it fails locally, Claude will reject it too.

---

## Make visual editor: empty fields are not the problem

**If a placeholder is empty, nothing “shifts” backslashes into random places.** Replace on an empty string usually returns empty; it does not splice in `\` by itself.

When you see `invalid escaped character` with “we never typed a backslash,” the usual cause is:

1. **Broken `replace()` formulas** that **literally output `\` characters** into the merged `content` string (then that whole string is embedded in JSON and breaks), or  
2. **Real `\` in intake** (paste/export) that you do not notice in the UI.

### What went wrong in the visual builder (your screenshots)

Patterns like this are **incorrect** for the substitution values:

- Using **black “`\`” pills** followed by ` + " \""` or “space after backslash”  
- A mix of **one backslash pill** and **`\\\\\` (five backslashes)** as the “search” pattern  

Those components are **literal characters** in the final text. They are **not** the same as the repo’s **`claude-starter-token-map.request.json`**, which uses **only**:

- second arg: a **normal space** wrapped in quotes — i.e. **`" "`** (quote, space, quote)  
- third arg: **`"\\"`** meaning *one backslash* inside Make’s string (how that is entered depends on Make; it must not leak extra `\` into the **outer** HTTP JSON)

If the formula builder turns that into visible `\ + " \"` in the export, the **merged** `messages[0].content` can contain raw `\` **before** `"` or letters — and the **HTTP body** stops being valid JSON.

### What to do instead

**Option A (recommended):** Do not rebuild the long `content` string in the visual formula rail. Use the **exact** `messages[0].content` from **`claude-starter-token-map.request.json`** (the file Node writes is valid JSON end-to-end). In Make: load/parse that JSON and pass `body` through, only substituting **`{{1.package}}`, `{{3.github_repo}}`** (or whatever truly must be dynamic) in a way that **does not** fracture the inner `replace(...)` text.

**Option B:** Use separate **Text / Replace** tools (or one **Set variable** formula) per field with **simple** arguments: replace `newline` → one space; replace literal `\` → space. Then **compose** the user message from those clean variables. Avoid backslash “pills” in the **replacement** string (replacement should be **only a space**, not `\` + space).

**Option C:** Build the API body with **Create JSON** / **JSON string** so Anthropic’s payload is **generated** from structured data, not one giant hand-typed string.

Rule of thumb: if the **evaluated** user message (before the HTTP module) contains any `\` except inside content you explicitly want, **inspect the formula** — empty placeholders are almost never the culprit.
