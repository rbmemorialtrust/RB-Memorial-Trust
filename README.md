# R.B Memorial Trust — Website

The website of **R.B Memorial Trust** (Ratan Babu Memorial Trust), Adarsh Laxmipur, Barhiya, Lakhisarai, Bihar 811302.
The Trust carries forward the life and values of Ratan Babu (1936–2015) through healthcare, education, livelihood and community welfare.

It is a static website: plain HTML, CSS and JavaScript with no build step and no server code.

## Folder structure

```
index.html                  All page sections (Home, About, Our Work, Donate, Contact …)
css/
  base.css                  Colours (light and dark), fonts, header, menus, buttons, cards, footer
  home.css                  Home page layout
  pages.css                 Ratan Babu biography, clinics, leadership, timeline
  theme.css                 Nature / animals / music theme, gallery and photo viewer
js/
  config.js                 ← EDIT: districts where the Trust works, verified impact figures
  core/helpers.js           Shared helper functions
  pages/content.js          Impact, districts, programmes, objectives, projects, registrations
  pages/news-events.js      ← EDIT: news stories and events
  pages/team.js             ← EDIT: leadership, doctors, volunteers, partners
  pages/faq-policies.js     FAQ and policies
  components/clinic.js      ← EDIT: Thursday clinic schedule and doctors
  components/gallery.js     ← EDIT: photo albums and captions
  components/theme.js       Theme icons, traits and the decorative vine
  components/instruments.js Drawings of Ratan Babu's instruments
  components/jaltarang.js   Playable jal tarang
  components/stories.js     ← EDIT: Stories of Ratan Babu
  app.js                    Page navigation, menus, forms, copy buttons
assets/images/
  logo/                     Trust emblem and full logo
  team/                     Office-bearers, doctors and Ratan Babu
  clinic/                   Clinic-day photographs
  memorial/                 The Memorial building and signboard
  garden/                   The Memorial garden
```

Scripts are plain (non-module) files loaded in order at the bottom of `index.html`. Keep that order when adding new files.

## Viewing the site

Open `index.html` in any browser, or publish it with **GitHub Pages**:
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)`.

The site is served at **https://rbmemorialtrust.org** (set by the `CNAME` file in this repository).
DNS for the domain:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | rbmemorialtrust.github.io |

## Common updates

| To change | Edit |
|---|---|
| A news story or event | `js/pages/news-events.js` |
| Clinic days or doctors | `js/components/clinic.js` and `js/pages/team.js` |
| A team photo | Replace the file in `assets/images/team/` (keep the same name) |
| Gallery photos | Add the file to `assets/images/…` and an entry in `js/components/gallery.js` |
| Bank / UPI / contact details | `index.html` (search for "Bank transfer" or "Contact Us") |
| Impact figures | `js/config.js` (only publish figures that can be verified) |

Text highlighted in yellow on the site marks details still to be filled in.

## Contact form

The "Send enquiry" form emails each enquiry to info.rbmemorialtrust@gmail.com through
Web3Forms (web3forms.com), a free service that needs no server. The address and access
key are in `js/config.js`; manage the form by signing in to web3forms.com with that Gmail
account. If sending ever fails, visitors are offered a pre-filled email instead.

## Share a memory

The **Share a memory** page (`#share-memory`) emails each story to the Trust for review.
To have approved stories appear on the site automatically, set up the Google Sheet as described
in `tools/google-apps-script/README.md` and paste its web-app URL into `STORIES_API` in
`js/config.js`.

## Still needed

- UPI ID and QR code (Donate page)
- Phone and WhatsApp (Contact page)
- Founder's personal message (Home page)
- 12A/12AB and 80G details, once obtained (Transparency page)
- An original photograph of Ratan Babu

## Credits

Technical support: Er. Rahul Kumar.
