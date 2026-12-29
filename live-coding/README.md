# Sakti Mujahid Imani, Personal Portfolio

Portfolio of Sakti Mujahid Imani, web developer. Live at **[sakti-mujahid.vercel.app](https://sakti-mujahid.vercel.app)**.

## Pages

| URL | Content |
|---|---|
| `/` | Main portfolio |
| `/interactive` | Interactive version: falling notes, 3D phone, project cards, certificate wheel |
| `/projects/<id>` | Project detail |
| `/deck-webdev`, `/deck-qa`, `/deck-jp` | Presentation decks |
| `/pantau` | Visitor monitor, admin only |

## Development

Requires Node.js 22 or newer.

```bash
git clone https://github.com/Sakti-122140123/Portofolio.git
cd Portofolio/live-coding
npm install
npm run dev      # http://localhost:5173
npm run lint
npm test         # rules in server/
npm run build    # output in dist/
```

`npm run dev` does not run the functions in `api/`, so `/pantau` works only on Vercel.
A push to `main` deploys to production.

## Structure

```
api/            Vercel Functions: track.js records visits, pantau.js serves /pantau
server/         Code shared by the functions, with its tests
public/         Images, certificates, 3D model
src/
  App.jsx       Picks the page from the URL
  assets/       Project documentation photos (see project-photos/README.md)
  components/
    common/  icons/  layout/     Shared parts
    sections/                    Main page
    interactive/                 /interactive and /projects/<id>
      phone/                     3D phone
    deck/                        Presentation decks
    pantau/                      Visitor monitor
  data/         All site content
  lib/          Language, loading screen, visit recording, certificate links
```

## Editing content

| What | Where |
|---|---|
| Profile and links | `src/data/profile.js` |
| Projects | `src/data/projects.js`, Indonesian text in `projectsIndonesian.js` |
| Experience | `src/data/experience.js` |
| Skills | `src/data/skills.js` |
| Certificates | `src/data/certificates.js` |
| Decks | `src/data/deck*Data.js` |

## Setting up /pantau

Nothing is recorded until these steps are done in the Vercel project:

1. **Storage**: create an Upstash for Redis database and connect it to this project.
   This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
2. **Settings, Environment Variables**: add `PANTAU_PASSWORD` with a long password.
3. Redeploy, then open `/pantau`.

Visits are kept for 90 days, and the footer tells visitors about it. To know who opened a
link, add a marker to it: `https://sakti-mujahid.vercel.app/?ref=company-name`.

## Credits

3D model: [iPhone 18 Pro Max](https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03) by [Ranguel](https://sketchfab.com/Ranguel), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modified.

Inspired by [robinmastromarino.com](https://robinmastromarino.com), [cydstumpel.nl](https://cydstumpel.nl), [riccardozanutta.com](https://riccardozanutta.com), and [tamalsen.dev](https://tamalsen.dev).
