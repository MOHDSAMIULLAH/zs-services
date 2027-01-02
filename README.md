# MEP, fire fighting and HVAC contractor website

A Next.js website for ZS Services, an MEP, fire fighting and HVAC contractor in Delhi NCR that also works pan-India.
It is built to bring in project enquiries, refilling and maintenance requests, and vendor registrations.

## Before you launch

1. Fill in every `[YOUR ...]` placeholder in `src/config/site.ts`. Run `npm run check:config` to list what is left.
2. Set up email delivery (see below), then send yourself a test enquiry with an attachment.
3. In `src/content/services.ts`, set `enabled: false` on any service you are not equipped or qualified to deliver.
4. Replace the stock photographs with your own. All of them are stand-ins.
5. Have a lawyer review the Privacy Policy and Terms pages, then set `legalReviewedOn` in `src/config/site.ts`.
6. Confirm the statements in `src/content/company.ts`, such as "Experienced Project Execution Approach" and
   "qualified manpower". They came from the project brief and nobody has verified them.

The owner stated three facts that are published as given: around 10 years of experience, pan-India service, and
current work at NMRC, Vasant Kunj and Chhattisgarh. Edit the list in `src/content/current-work.ts`, and remove a site when it is finished.

The mission, vision, strengths and milestones in `src/content/company.ts` come from the company profile. The owner
confirmed on 31 December 2026 that work orders support the NMRC and NBCC entries and that both clients may be named.
Client entries are in `src/content/current-work.ts` and `src/content/project-experience.ts`.

The services are always presented in the owner's order: MEP, then fire fighting, then HVAC. The list is in `src/content/services.ts`.
Fire fighting covers five pages, and annual maintenance covers MEP, fire and HVAC. Painting appears only as past experience, in `src/content/project-experience.ts`.

MEP includes electrical installation. Check which electrical contractor licence you need in each state you serve. The
website claims none.

Refilling, hydrostatic testing, and pickup and delivery are offered on the owner's confirmation. Check which licences
or registrations they need in each state you serve. The website claims none.

The two guides in `src/content/guides.ts` are safety advice. They repeat Bureau of Indian Standards documents and link
to them. Recheck them when IS 2189 or IS 2190 is revised. Refill and pressure test intervals are left out on purpose,
because nobody has checked them against an official copy of IS 2190:2024.

Do not publish certifications, client logos, government approvals, project counts or other client names unless you
hold documents that prove them.

## Installation

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Serves the production build |
| `npm run lint` | Checks code style and common mistakes |
| `npm run typecheck` | Checks TypeScript types |
| `npm test` | Runs the enquiry, content and helper tests |
| `npm run check:config` | Lists business details that are still placeholders |
| `npm run build:profile` | Prints the company profile PDF. Run it after `npm run build` |

## Production build

```bash
npm run check:config
npm run build
npm start
```

The website needs a host that runs Node.js, because the enquiry form uses an API route. A static file host will
not work.

## Contact details

Everything lives in `src/config/site.ts`: business name, logo, phone, WhatsApp, email, address, website URL,
Google Maps embed URL, social links and service locations. Change it there and the whole website updates.

Until a value is real, its button is switched off and search engines receive no business data. The
`LocalBusiness` structured data appears by itself once the name, phone, email, address and URL are all set.

**Logo:** the header and footer use `public/logo.svg`, set in `src/config/site.ts`. It sits on a dark background, so
it needs white lettering. Square icons use the ZS mark from `src/lib/brand-mark.ts`, which `src/app/icon.svg` repeats.
Ready-made files for letterheads, WhatsApp and social profiles, and your original artwork, are in `brand/`.

**Google Maps:** in Google Maps choose Share, then Embed a map. Copy only the `src` address of the iframe into
`googleMapsEmbedUrl`. It must start with `https://www.google.com/`, because the security policy blocks other sources.

## WhatsApp

Set `whatsapp` in `src/config/site.ts` with the country code, for example `+91` followed by the ten digit number.
This switches on every WhatsApp button.

WhatsApp is also the fallback for the enquiry form. If email is not configured or fails, the visitor sees a
"Continue on WhatsApp" button with their details already written. Files cannot travel this way, so the form
asks them to attach the files in the chat. If neither channel is configured, the form says so and keeps the details.

## Email setup

The form sends enquiries through [Resend](https://resend.com).

1. Create a Resend account and verify your domain there.
2. Create an API key with sending access.
3. Copy `.env.example` to `.env.local` and fill it in:

   | Variable | Value |
   | --- | --- |
   | `RESEND_API_KEY` | The API key. Secret: never commit or share it |
   | `ENQUIRY_FROM_EMAIL` | Sender on your verified domain |
   | `ENQUIRY_RECIPIENT_EMAIL` | Optional. Overrides `enquiryRecipientEmail` in `src/config/site.ts` |

4. Add the same variables in your hosting provider's settings, then redeploy.

The server checks every field, file type, file signature and size, and ignores requests from other websites. It
accepts up to 3 files and 4 MB in total. The limit of 5 enquiries per 10 minutes per visitor is held in memory, so
each server instance counts separately. If you run many instances or attract spam, add rate limiting at your host.

Enquiries are only emailed. The website does not store them.

## Replacing images

Photographs are in `src/assets/images`. Keep the same file name and nothing else needs to change. Next.js resizes
them and serves AVIF or WebP. Update the matching description when the subject changes:

| Folder | Descriptions are in |
| --- | --- |
| `hero` | `src/components/home/hero.tsx` |
| `about` | `src/components/home/about-section.tsx` |
| `current-work` | `src/components/home/current-work-section.tsx` |
| `services` | `src/content/services.ts` |
| `industries` | `src/content/industries.ts` |
| `projects` | `src/content/projects.ts` |
| `pages` | Page headers, decorative, no description needed |

Use images at least 1600 pixels wide (2400 for `hero` and `pages`).

## Adding real projects

1. Get the client's permission to publish.
2. Save the photograph in `src/assets/images/projects`.
3. In `src/content/projects.ts`, import it and add an entry:

   ```ts
   {
     id: "unique-id",
     title: "Project title",
     category: "Sprinkler Systems",
     image: importedPhoto,
     imageAlt: "What the photograph shows",
     location: "Area, city",
     scope: "What you executed",
     isSample: false,
   },
   ```

4. Delete the sample entries as you go. The sample notice disappears when none are left.

The first entry gets the large tile, so put your strongest project there.

## Adding a service area page

A city gets its own page only when you have confirmed work there. Add the city to `ServiceAreaSlug` and `serviceAreas`
in `src/content/locations.ts`, then set `area` on its entry in `src/content/current-work.ts` or
`src/content/project-experience.ts`. Pages that differ only in the city name can hurt search rankings.

When the last site in an area finishes, move it to the past projects in `project-experience.ts`, so the page keeps its content.

## Company profile PDF

Visitors read `public/zs-services-company-profile.pdf` on the Portfolio page, or download it. It is printed from the `/company-profile` page, which uses
the same content files as the website. After you change services, clients or contact details, update it:

```bash
npm run build
npm run build:profile
```

This needs Google Chrome and Ghostscript, which shrinks the file. If they are not found as `google-chrome` and `gs`,
set `CHROME_PATH` and `GHOSTSCRIPT_PATH`. Commit the new PDF and deploy again.

The older profile PDFs are in `private/`, which git ignores. They list work you do not offer on the website, and one holds an internal note, so do not publish them.

## Connecting a custom domain

1. Deploy the project to a Node.js host and add your domain in its settings.
2. Add the DNS records the host shows you at your domain registrar.
3. Wait until the host reports that HTTPS is active.
4. Set `url` in `src/config/site.ts` to the final address, for example `https://www.example.com`, and redeploy.
   Canonical links, the sitemap and social previews all use it.
5. Submit `/sitemap.xml` in Google Search Console.

## Project structure

| Folder | Contents |
| --- | --- |
| `src/app` | Pages, API route, sitemap, robots and social image |
| `src/components` | Interface, grouped by area |
| `src/config` | Business details and navigation |
| `src/content` | Services, guides, FAQs, service areas, projects, experience, industries, company profile and enquiry copy |
| `src/lib` | Enquiry rules, email delivery, links and SEO helpers |
| `tests` | Automated tests |

## Photo credits

Photographs are from Unsplash under the [Unsplash License](https://unsplash.com/license). Where the photographer was
not recorded, the link goes to the source file. Several were cropped or mirrored.

| File in `src/assets/images` | Photographer | Source |
| --- | --- | --- |
| `about/pump-technician.jpg` | Ali Mkumbwa | https://unsplash.com/photos/-jGxwyJ4NOI |
| `hero/ceiling-services-installation.jpg` | Valentin Lacoste | https://unsplash.com/photos/5l991aLrCJ8 |
| `industries/commercial-buildings.jpg` | Not recorded | https://images.unsplash.com/photo-1486406146926-c627a92ad1ab |
| `industries/corporate-offices.jpg` | Not recorded | https://images.unsplash.com/photo-1497366811353-6870744d04b2 |
| `industries/education.jpg` | Not recorded | https://images.unsplash.com/photo-1562774053-701939374585 |
| `industries/healthcare.jpg` | Tasha Kostyuk | https://unsplash.com/photos/Pk-KuizxQv8 |
| `industries/industrial.jpg` | Craftsman Concrete Floors | https://unsplash.com/photos/bYcnue7qKNk |
| `industries/infrastructure.jpg` | Jao Kop | https://unsplash.com/photos/ZovCK9PgffY |
| `industries/residential.jpg` | Not recorded | https://images.unsplash.com/photo-1545324418-cc1a3fa10c00 |
| `industries/shopping-malls.jpg` | Not recorded | https://images.unsplash.com/photo-1519567241046-7f570eee3ce6 |
| `pages/about.jpg` | Not recorded | https://images.unsplash.com/photo-1541888946425-d81bb19240f5 |
| `pages/contact.jpg` | Not recorded | https://images.unsplash.com/photo-1503387762-592deb58ef4e |
| `pages/industries.jpg` | Not recorded | https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a |
| `pages/projects.jpg` | Chris Gray | https://unsplash.com/photos/qDisWJ9RLHc |
| `pages/services.jpg` | T K | https://unsplash.com/photos/9AxFJaNySB8 |
| `projects/sample-hvac-outdoor-units.jpg` | Viktor Lotarev | https://unsplash.com/photos/PqnP6UfzJ2E |
| `projects/sample-mep-plant-piping.jpg` | Crystal Kwok | https://unsplash.com/photos/mhUsz2ezlXQ |
| `projects/sample-plumbing-plant-room.jpg` | Immo Wegmann | https://unsplash.com/photos/U0jpGKtMtWE |
| `projects/sample-sprinkler-pipework.jpg` | Radek Sobczyk | https://unsplash.com/photos/ETgShag8Pxs |
| `services/hvac.jpg` | Compagnons | https://unsplash.com/photos/yZmHFF-g-W0 |
| `services/mep.jpg` | Clemens van Lay | https://unsplash.com/photos/RyCi_u4dimk |

Some photographs come from Wikimedia Commons under licences that require a visible credit. The credits are shown on the
Terms page and kept in `src/content/image-credits.ts`. They cover `current-work/metro-platform.jpg`,
`industries/metro-transit.jpg`, `projects/sample-metro-hose-reel.jpg` and the fire photographs in `services`. Remove a
credit only when you replace its photograph.

The pictures in `profile` are illustrations from the owner's own company profile. The PDF uses only those and photographs
that need no credit, and labels each one as illustrative.

These photographs are CC0 and need no credit:

| File in `src/assets/images` | Photographer | Source |
| --- | --- | --- |
| `projects/sample-manual-call-point.jpg` | Alina Kakshapati | https://wordpress.org/photos/photo/77168db8cb/ |
| `projects/sample-yard-hydrant.jpg` | mujuonly | https://wordpress.org/photos/photo/3296835964/ |
| `projects/sample-hose-rack.jpg` | Raysonho | https://commons.wikimedia.org/wiki/File:FireHose.JPG |
