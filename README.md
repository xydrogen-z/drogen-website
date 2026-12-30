# Drogen Website

Official website for the [Drogen programming language](https://github.com/xydrogen-z/drogen), built with **Nuxt 3 (Vue 3)** and deployed as a static site to GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

## Static build

```sh
npx nuxi generate
```

The generated site is written to `.output/public` with `baseURL: '/drogen-website/'`.

## Deployment

Pushes to `main` trigger `.github/workflows/pages.yml`, which clones the SHA-256 Git repository directly with `git clone`, generates the static Nuxt 3 output, and deploys to GitHub Pages.

## License

Licensed under the GNU Affero General Public License v3.0. See [LICENSE](LICENSE).
