# USA Travel Atlas

A static travel tracker for:

- All 50 U.S. states
- 63 U.S. national parks
- Local browser persistence
- Real U.S. state boundaries
- Printable PDF export of the map

## Local use

Open `index.html` directly, or run a local server:

```bash
/opt/miniconda3/envs/cs/bin/python -m http.server 8000
```

Then open <http://localhost:8000>.

Direct local opening works because the U.S. atlas map data is also bundled as `data/states-albers-10m.js`.

## Deployment

This project is now self-contained. D3, TopoJSON, and the U.S. atlas map data are stored locally in:

- `vendor/`
- `data/`

That means it can be deployed as a plain static site.

### Netlify

1. Push this folder to a GitHub repository.
2. Log in to [Netlify](https://netlify.com).
3. Click `Add new site` -> `Import an existing project`.
4. Select your GitHub repo.
5. Leave the build command empty.
6. Set the publish directory to `/` or leave it as the repository root.
7. Deploy.

### Vercel

1. Push this folder to a GitHub repository.
2. Log in to [Vercel](https://vercel.com).
3. Click `Add New...` -> `Project`.
4. Import the repository.
5. Framework preset: `Other`.
6. Leave the build command empty.
7. Output directory: leave blank.
8. Deploy.

## Included config

- `netlify.toml`
- `vercel.json`

These are minimal static-site configs to make deployment simpler.
