# Splendor's Enterprise

A React and TypeScript website built with Vite.

## Run locally

```sh
npm ci
npm run dev
```

## Build for GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes the `dist` directory whenever a commit is pushed to `main`. It can also be started manually from the repository's **Actions** tab.

To enable publishing, open the repository's **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**. The workflow needs the repository's Pages and Actions permissions enabled. Its URL will be `https://<owner>.github.io/<repository>/` for a project repository.

The Vite config uses relative asset paths, so the built site works from the repository subpath used by GitHub Pages.
