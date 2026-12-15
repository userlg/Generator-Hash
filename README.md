# Generator-Hash: BCrypt Hash Generator

**English** · [Español](README-ES.md)

A free, open-source **bcrypt hash generator** that runs entirely in your browser. Type a password, get a bcrypt hash, copy it in one click, keep a local list and export it to PDF. No server, no sign-up.

**[Try it live → userlg.github.io/Generator-Hash](https://userlg.github.io/Generator-Hash/)**

![Vue.js](https://img.shields.io/badge/vue_3-35495e?style=flat-square&logo=vuedotjs&logoColor=4FC08D)
![TypeScript](https://img.shields.io/badge/typescript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwind_css-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/pinia-ffd859?style=flat-square&logo=pinia&logoColor=black)
![Vitest](https://img.shields.io/badge/vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-cba6f7?style=flat-square)

![Generator-Hash on desktop: the new-hash form on the left and the saved hashes list on the right](docs/screenshots/desktop.png)

## Features

- **bcrypt in the browser.** Hashes are made with [`bcrypt-ts`](https://github.com/Mister-Hope/bcrypt-ts) (cost factor 10). The password never leaves your device and is never stored.
- **One-click copy.** Copy the latest hash or any saved one; the button confirms when it is done.
- **Local history.** Each hash is saved with a label and date in your browser (`localStorage`, via Pinia Persisted State). Newest first, delete one or clear all.
- **PDF export.** Download your list as a PDF, with an optional name on the report.
- **Works on any screen.** Designed for phones (375 px), tablets and desktops.
- **Accessible.** Keyboard friendly with visible focus, labelled controls, screen-reader announcements and support for reduced motion.

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Generator-Hash on a phone" width="300" />
</p>

## What is bcrypt?

bcrypt is a password-hashing function designed to be slow on purpose, with a built-in salt, so stolen hashes are hard to crack. A bcrypt hash looks like `$2a$10$...`: `2a` is the version, `10` is the cost factor and the rest holds the salt and the hash. Use this tool to create test users, seed databases or check how bcrypt output looks.

> Tip: for real production passwords, hash on your server with a maintained library. This tool is meant for development, testing and learning.

## Tech stack

- [Vue 3](https://vuejs.org/) with the Composition API and `<script setup>`
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/) + `pinia-plugin-persistedstate`
- [Tailwind CSS](https://tailwindcss.com/) with a [Catppuccin Mocha](https://catppuccin.com/) palette
- [Lucide](https://lucide.dev/) icons
- [`pdf-lib`](https://pdf-lib.js.org/) and `downloadjs` for the PDF
- [Vitest](https://vitest.dev/) + [Vue Test Utils](https://test-utils.vuejs.org/)

## Getting started

Requires Node.js (current LTS) and [Yarn](https://yarnpkg.com/).

```bash
git clone https://github.com/userlg/Generator-Hash.git
cd Generator-Hash
yarn install
yarn dev
```

Open the URL Vite prints (by default <http://localhost:5173/Generator-Hash/>).

## Scripts

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `yarn dev`      | Start the dev server                          |
| `yarn build`    | Type-check with `vue-tsc` and build to `dist` |
| `yarn preview`  | Serve the production build locally            |
| `yarn test`     | Run the Vitest suite                          |
| `yarn coverage` | Run tests with coverage                       |
| `yarn deploy`   | Publish `dist` to the `gh-pages` branch       |

## Project structure

```
src/
├── assets/          # Image used in the PDF
├── components/
│   ├── layout/      # TheHeader, TheFooter
│   ├── ui/          # BaseButton, BaseInput, CopyButton
│   ├── PasswordForm.vue   # New-hash form and latest result
│   ├── PasswordTable.vue  # Saved hashes, PDF export, clear all
│   └── UserDashboard.vue  # Page layout
├── composables/     # usePDFGenerator
├── interfaces/      # Password type
├── security/        # bcrypt wrapper
├── stores/          # Pinia store (persisted)
├── App.vue
└── main.ts
tests/               # Vitest unit and component tests
```

## Contributing

Issues and pull requests are welcome. Fork the repo, create a branch, run `yarn test` and open a PR.

## License

[MIT](LICENSE) © Luis Güipe ([userlg](https://github.com/userlg)) · [userlg.github.io](https://userlg.github.io/)
