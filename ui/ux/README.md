UI/UX package for REKO — ready to add to target repo under `ui/ux`.

Contents:
- `index.html` — main UI/UX HTML file.
- `assets/branding/` — images (placeholders copied into this workspace; ensure you copy actual image files).
- `uploads/` — sample uploads.

How to add these files to https://github.com/WISEONExyz/REKO.git under `ui/ux`:

1. Clone the target repository:

```bash
git clone https://github.com/WISEONExyz/REKO.git
cd REKO
```

2. Create the `ui/ux` directory and copy files from your local project:

```bash
mkdir -p ui/ux/assets/branding ui/ux/uploads
# From your workspace root (where this ui-ux folder lives):
cp -r "../user/ui-ux/index.html" ui/ux/
cp -r "../user/assets/branding/" ui/ux/assets/
cp -r "../user/uploads/" ui/ux/
```

(On Windows cmd use `xcopy` or PowerShell `Copy-Item -Recurse`.)

3. Commit and push (recommended to use a branch):

```bash
git checkout -b feature/ui-ux-reko
git add ui/ux
git commit -m "Add UI/UX package for REKO — user-facing site"
git push origin feature/ui-ux-reko
```

4. Open a pull request on GitHub to merge into `main` or the appropriate branch.

Notes:
- This workspace includes image files in `assets/branding` and `uploads`. The `cp` steps above copy them into the repo.
- If you want, I can prepare a branch and push on your behalf — you must provide a GitHub access token or enable push permissions locally.
