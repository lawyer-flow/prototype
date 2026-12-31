# Lawyer Flow · Prototype

An AI-assisted design archive and interactive prototype for a small law firm. This project explores workflows in Spanish using fictional records. The actual application lives in separate [frontend](https://github.com/lawyer-flow/frontend) and [backend](https://github.com/lawyer-flow/backend) repositories.

**Use fictional data only.** No account, API or database is required. Changes stay in browser storage when available. Choose **Despacho** (or **Demo** on small screens) and **Restablecer demo** to reset the active preview.

## Run locally

Use Bun for packages and Vite. The tests also use Node.js. The project was tested with Bun 1.4 and Node.js 22.

```sh
bun install --frozen-lockfile
bun run dev
```

Open the URL Vite prints. The React app needs a web server, so opening the source HTML from disk will not start it.

| Entry                         | What to try                                                                                                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `./`                          | Open the v11 prototype. Use **Archivo** in the notice to return to the evolution index. Open **Clientes**, select **María Demo** and follow **Autorización de residencia** to edit a phase or add a reminder. |
| `./#sprint=2`                 | Open one sprint directly. Change the number from 1 to 4.                                                                                                   |
| `./evolucion.html#evolucion`  | Compare versions on desktop and mobile. Enlarge an image, use the arrow keys to browse and press Escape to return.                                         |
| `./evolucion.html#sprints`    | Compare the four cumulative steps in v10 and v11, from clients to reminders. Each step stores its own data.                                                |
| `./evolucion.html#laboratorio` | Switch between six palettes and light or dark mode without leaving the current view.                                                                      |
| `./demo.html`                 | Open the same v11 prototype under its previous URL.                                                                                                        |

## Build and test

```sh
bun run lint
bun run build
bun run preview
```

The project uses the TypeScript 7 compiler through the `typescript7` package alias. The ESLint parser still requires the TypeScript 6 API. Both packages are development dependencies.

The build produces a static `dist/` directory. Relative asset paths support hosting under a subdirectory such as a GitHub Pages project. Previewing a build does not publish it.

Pushes to `main` publish that build with the GitHub Actions workflow in `.github/workflows/deploy.yml`. In the repository settings, set **Pages → Source** to **GitHub Actions**. The published site is `https://lawyer-flow.github.io/prototype/`.

For the Chromium tests, install the browser once and run the test suite after building. The tests start a separate local preview server.

```sh
bunx playwright install chromium --only-shell
bun run test:e2e
```

## Maintain the archive

- The portal in `src/portal/` uses React, TypeScript and Tailwind CSS. Its comparison data lives in `src/data/versions.json`. The last entry is the live prototype.
- The live demo lives in `src/prototype/`. Edit fictional records in `data/sample.ts` and design tokens in `styles/colors.css`.
- React pages, components and dialogs use `.tsx`. Keep event handlers outside JSX and extract stateful interactions into `hooks/`. Form fields, drafts and validation live together in `forms/`.
- Shared data types live in `types/`. Use `services/` for reusable TypeScript functions such as filtering, date formatting, browser history and storage. The demo has no connection to the production API.
- Run `bun run typecheck` to check strict TypeScript separately. The build also runs this check.
- Historical prototypes in `public/archive/` keep their HTML implementations. Contact details were replaced with fictional examples and storage keys isolated. Version 10 also includes its original palette lab.
- To add a release, first keep the previous demo as a standalone snapshot at `public/archive/vNN.html` with its own local storage keys and assets. Append the new entry to the catalog, update the active demo, and add its eight screenshots under `public/screenshots/`. Use the naming pattern `NN-{agenda,clientes,expedientes,ficha}-{pc,movil}.png`, with desktop at 1360 × 960 and mobile at 390 × 844. Capture only clean demo data. The comparator and tests read the catalog automatically.

## License

[MIT](LICENSE). The Inter font is distributed under the [SIL Open Font License 1.1](public/assets/OFL.txt). Historical files retain their embedded font notices.
