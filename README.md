# Claude Starter token-map request (Make / Ahana)

Public, minimal artifact for **[Make](https://www.make.com/)** workflows that call **Anthropic’s Messages API** to generate Ahana Starter site token maps. Your main website repos can stay private; only this repo needs to be public if you load the payload by URL.

## What’s included

| File | Purpose |
|------|---------|
| `claude-starter-token-map.request.json` | Messages API body: `model`, `max_tokens`, `system`, `messages` (includes Make merge tags such as `{{1.package}}` and `replace(...)` helpers). |
| `scripts/write-claude-token-prompt.mjs` | Regenerates the JSON when prompts or token lists change. Requires Node.js. |
| `anthropic-make-request.md` | Troubleshooting Anthropic **`invalid escaped character`** and Make quirks. |

## Raw URL (GitHub)

After this repository exists on GitHub under **OWNER** / **REPONAME**, on branch **BRANCH**:

```txt
https://raw.githubusercontent.com/OWNER/REPONAME/BRANCH/claude-starter-token-map.request.json
```

Example (rename to match your repo):

```txt
https://raw.githubusercontent.com/GetAhana/ahana-claude-starter-make/main/claude-starter-token-map.request.json
```

Open that URL in a browser—you should see only JSON.

## Publish on GitHub (one-time)

1. On GitHub: **New repository** → name it (e.g. `ahana-claude-starter-make`) → **Public** → Create (no README/license required if pushing from local).
2. On your PC, in **this folder**:

```powershell
cd "c:\Users\John\OneDrive\AHANA\ahana-claude-starter-make"
git init
git add .
git commit -m "Initial public Claude starter Make request artifact"
git branch -M main
git remote add origin https://github.com/OWNER/ahana-claude-starter-make.git
git push -u origin main
```

3. Optionally add the same **`write-claude-token-prompt.mjs`** edits to **this** repo’s script in your **private** monorepo, or treat this repo as canonical and copy the generated JSON inward when needed.

## Regenerate `claude-starter-token-map.request.json`

After editing `scripts/write-claude-token-prompt.mjs`:

```powershell
cd "c:\Users\John\OneDrive\AHANA\ahana-claude-starter-make"
node scripts/write-claude-token-prompt.mjs
```

Commit and push; Make’s HTTP “get file” step will pull the updated JSON.

## Make consumption

Prefer **HTTP: Get a file** using the **raw** URL, then merge the result into Anthropic—or parse JSON and only override fields you control. Avoid rebuilding nested `replace(...)` by hand in the visual editor; see **`anthropic-make-request.md`**.
