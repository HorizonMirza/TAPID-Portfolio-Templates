# TAP.ID Portfolio Templates

Six Portfolio Templates for TAP.ID.

## Portfolio Templates

| [Computer Science](https://horizonmirza.github.io/TAPID-Portfolio-Templates/teknologi/) | [Insurence](https://horizonmirza.github.io/TAPID-Portfolio-Templates/asuransi/) |
| --- | --- |
| [![Computer Science template with Arga Pradana](.github/assets/technology.jpg)](Portfolio%201%20-%20Computer%20Science/README.md) | [![Insurence template with Alya Wicaksana](.github/assets/insurance.jpg)](Portfolio%202%20-%20Insurence/README.md) |

| [Management](https://horizonmirza.github.io/TAPID-Portfolio-Templates/management/) | [Visual Design](https://horizonmirza.github.io/TAPID-Portfolio-Templates/dkv/) |
| --- | --- |
| [![Management template with Bima Santosa](.github/assets/management.jpg)](Portfolio%203%20-%20Management/README.md) | [![Visual Design template with Keira Maheswari](.github/assets/visual-design.jpg)](Portfolio%204%20-%20Visual%20Design/README.md) |

| [Finance](https://horizonmirza.github.io/TAPID-Portfolio-Templates/finance/) | [General](https://horizonmirza.github.io/TAPID-Portfolio-Templates/general/) |
| --- | --- |
| [![Finance template with Rania Hartono](.github/assets/finance.jpg)](Portfolio%205%20-%20Finance/README.md) | [![General template with Kirana Dewi](.github/assets/general.jpg)](Portfolio%206%20-%20General/README.md) |

## Repository Structure

Each `Portfolio N - …` folder contains an independently deployable Astro site and its documentation.

| Path | Purpose |
| --- | --- |
| `Frontend/src/portfolio.json` | Profile, project, contact, and theme settings |
| `Frontend/src/pages/` | English and Indonesian routes and the 404 page |
| `Frontend/src/components/` and `Frontend/src/styles/` | Layout, sections, and appearance |
| `Frontend/public/` | Photos, project images, brand icons, and fonts |
| `Documentation/` | Client setup guide and Word manual |
| `.github/pages/` | Gallery source and the build that verifies GitHub Pages links |

## Client Setup

1. Copy the chosen theme and edit `Frontend/src/portfolio.json` with the public content approved by the client. Set `settings.demo` to `false`.
2. Deploy with the **Astro** preset in Vercel. Set **Root Directory** to the theme’s `Frontend` folder and **Output Directory** to `dist`.
3. Set `TAPID_SITE_URL` to the public HTTPS URL if the client uses a preferred domain. Vercel's production URL is used by default when system environment variables are enabled.
4. Check both languages, the custom 404 page, and all public contact links. Add the published site to the client’s Linktree.

Each template includes a guide to customizing, building, and deploying the site.
