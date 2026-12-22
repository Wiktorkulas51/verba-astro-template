# Verba, free Astro template

**Industry:** Language school

Verba is a website template for language schools that teach small groups, with a six question level test that ends with the student's level and the groups that match it, a schedule of new groups filtered by lesson day with places left, course bands for children, teens, adults and companies with the price per semester and per lesson, teachers who greet visitors in their own language, honest exam results and student stories. Sunny yellow, warm paper and Red Hat Display with Newsreader italics for foreign words give the website a lively, welcoming character.

[![Verba homepage](docs/screenshot.webp)](https://webscale.pl/preview/verba/)

- **Live preview:** https://webscale.pl/preview/verba/
- **Template page:** https://webscale.pl/en/astro-templates/verba/

Built with Astro, Tailwind CSS v4 and TypeScript. English is served at `/` and Polish at `/pl/`.

## What is included

- Level test with six questions, the resulting level and matching groups
- Schedule of new groups with a lesson day filter and places left
- Course bands with the price per semester and per lesson
- Teachers with a greeting in the language they teach
- Exam results counted for every student
- Student stories with level progress, to be replaced with genuine testimonials
- FAQ with FAQPage structured data
- Course pages with the programme, schedule and price
- Polish and English versions
- Desktop, tablet and mobile layouts

## Run it in 3 steps

You need Node.js 22.12 or newer.

1. Download the ZIP from the **Code** menu, or clone the repository, and open the folder in a terminal.
2. Install the dependencies:

   ```bash
   npm ci
   ```

3. Start the local server and open the address shown in the terminal:

   ```bash
   npm run dev
   ```

`npm run build` writes the finished website to `dist/`. See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting.

## Where to change the content

| What | Where |
| --- | --- |
| Company name, address, phone, e-mail | `src/data/<locale>/global/company.json` |
| Page titles and descriptions | `src/data/<locale>/global/seo.json` |
| Menu and footer | `src/data/<locale>/navigation/` |
| Homepage sections | `src/data/<locale>/sections/` |
| Subpages | `src/data/<locale>/pages/` |
| Photos | `public/images/` |
| Colors and fonts | `src/styles/`, start with `themes.css` and `tailwind-theme.css` |
| Website address and languages | `site.config.mjs` |

`<locale>` is `en` or `pl`. More details are in [CUSTOMIZATION.md](CUSTOMIZATION.md) and [CONTENT-GUIDE.md](CONTENT-GUIDE.md). If you work with an AI coding tool, start with [AI-QUICKSTART.md](AI-QUICKSTART.md).

The contact form does not send messages until you set `endpoint` in `src/data/<locale>/global/form-messages.json`.

## Replace before publishing

Everything in this template is fictional and must be replaced or verified before publication:

- Company name, address, phone number, e-mail address and social media links.
- Reviews, numbers, prices, team names and qualifications.
- Photographs. They are AI generated and show fictional people and places.
- Privacy policy, terms and cookie policy. Have a lawyer prepare or review them.

## Checks

```bash
npm run ai:check
npm run build
```

## License

Verba is free for personal and commercial websites, including websites for your clients. You may not sell the template itself. See [LICENSE.md](LICENSE.md) for the full terms and [ASSETS-LICENSES.md](ASSETS-LICENSES.md) for images, fonts and icons.

The footer contains a link to [WebScale](https://webscale.pl/). We would appreciate it if you kept it, but you may remove it.
