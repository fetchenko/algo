# algo

## GitHub Pages

This repository publishes HTML files to GitHub Pages.

- Only `.html` files are included in the deployment.
- Original directory structure is preserved.
- Deployment runs automatically when HTML files change on `main`.
- Changes to TypeScript implementations, tests, and documentation do not trigger deployment.
- The workflow can also be started manually with `workflow_dispatch`.

Each HTML file is available at its corresponding repository path.

To enable deployment, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
