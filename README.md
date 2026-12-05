# Telugu Global Business Forum

A responsive, 20-page founding membership site with the original TGBF emblem extracted from the supplied PowerPoint. Static HTML is generated at build time so readers and search engines receive the full page on the first request. Navigation, the committee dropdown and mobile accordion, the event carousel and forms work with lightweight browser JavaScript.

## Run locally

Requires Node.js 24 and Python 3. From this directory:

```sh
node build.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173. There are no package dependencies. Repeat the build after source edits.

The site includes Home, Vision & Mission (including About), a committee directory, 14 committee profiles, Membership, Events and Contact. Member benefits and the interest form live on Membership.

## Edit or deploy

- Edit visitor copy, membership roles, committees, programs and event names in `content.ts`. Components and page metadata are in `build.mjs`. Colors, type and responsive rules are in `style.css`.
- Set membership rates in `membershipPlans`. To fill a leadership slot, place the portrait in `dist/assets` and set the entry in `officers` in `content.ts`, for example `"Real Estate": {"Chairperson": {name: "Full name", photo: "/assets/portrait.webp"}}`. The directory uses the same chairperson entry as the committee page. Rebuild after editing.
- Images live in `dist/assets`. Preserve the original `tgbf-logo.png` and the aspect ratio of its derivatives.
- For Vercel, select this directory as the project root, choose the Other framework preset, Node 24, build command `node build.mjs` and output directory `dist`. Set `SITE_URL` to the full deployment origin. The build uses it for the canonical link, social preview, sitemap and robots file.
- The membership and newsletter forms run in preview mode. They validate in the browser and show an inline confirmation. They do not retain, transmit or enroll anyone until connected. To activate, implement POST handlers at `/api/join` and `/api/newsletter` or replace their form actions in `build.mjs`. Set the corresponding `connected` values in `app.js` to true and rebuild. The service must validate all fields and consent server-side, protect against abuse, and return a successful HTTP status only after accepting the submission.
- Add verified social links and supply approved mentor profiles and event dates when available. Membership benefits, committees and events are founding-stage plans.

The website uses illustrative Unsplash photography. The hero shows a city avenue, the introduction shows colleagues working together, and event cards show a conference audience, a workshop and an office meeting. These images illustrate the proposed programs. Original image IDs, in that order, are `photo-1519501025264-65ba15a82390`, `photo-1521737711867-e3b97375f902`, `photo-1540575467063-178a50c2df87`, `photo-1531482615713-2afd69097998` and `photo-1556761175-b413da4baf72`.

Women Entrepreneurs committee photograph by Walls.io via [Pexels](https://www.pexels.com/photo/women-sitting-in-a-boardroom-and-talking-during-a-business-meeting-15543044/).
