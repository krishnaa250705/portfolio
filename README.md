# Triveda Adds

A responsive corporate website for an advertising and creative media company in Cherthala, Kerala. Built with React, Vite, TypeScript, Tailwind CSS, Lucide React and Framer Motion.

The build uses the WebAssembly versions of Rollup and esbuild. Tailwind is compiled through a small Vite plugin in `vite.config.ts` that scans the source files for utility classes.

## Run locally

Install Node.js 22.12 or newer, then open a terminal in this folder.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To create and preview the production build, run

```sh
npm run build
npm run preview
```

The production files are in `dist/`. The preview server is for local inspection.

## Edit content

Edit `src/data/company.ts` for the address, phone, email, WhatsApp link, social links, service descriptions, short films, director profile and media collections. Verify the supplied phone number, email and office address before publishing.

### Managing Director

The profile is intentionally unpublished until the company verifies the director’s details. The supplied image appears to depict a public figure and was not used as a company portrait. Obtain the company’s approved portrait and place it at `public/images/md-profile.jpg`. Set `director.photo` to `images/md-profile.jpg`, fill in the verified name, qualification, background, experience, biography, message and vision, then set `published` to `true`. Add verified profile links to `director.links` if desired.

### Portfolio and gallery

Add approved images to `public/images/portfolio/` and `public/images/gallery/`. Add entries to the `portfolio` and `gallery` arrays with `title`, `category`, `src` and descriptive `alt` values. For example, a source path has the form `images/portfolio/project.webp`. Portfolio categories must match the entries in `categories`. The default portfolio illustrations are explicitly labelled as concepts and are replaced when real projects are added. The gallery displays an empty state until photos are supplied.

### Enquiries

Without a form endpoint, the enquiry form opens a prefilled email draft addressed to the company. The visitor must send the email. For direct submissions, create a Formspree form and set `VITE_FORMSPREE_ENDPOINT` in `.env.local` to its public form endpoint. The site reports success only after a successful response. Do not put private credentials in Vite environment variables.

### Configuration and search

Copy `.env.example` to `.env.local`. Set `VITE_SITE_URL` to the complete public site URL without a trailing slash. Set `VITE_BASE_PATH` to `/` for a custom domain or `/REPOSITORY/` for a GitHub Pages project. Set `VITE_GOOGLE_SITE_VERIFICATION` to the Search Console HTML meta tag’s content value if using that verification method. Rebuild after changing these values.

The build generates `sitemap.xml` and `robots.txt` using the site URL. The HTML includes canonical, social sharing and description metadata. Replace the default example URL before publishing. After deployment, verify ownership in Google Search Console and submit the sitemap URL.

## Publish with GitHub Pages

1. Create a GitHub repository named `triveda-adds` and put this project in its root.
2. Set `VITE_BASE_PATH=/triveda-adds/` and `VITE_SITE_URL=https://YOUR-USERNAME.github.io/triveda-adds` in `.env.local`.
3. Run `npm install` and `npm run build`.
4. Copy the contents of `dist/` into a folder named `docs/` in the repository root. Add an empty `docs/.nojekyll` file.
5. Commit and push the source and `docs/` folder to GitHub. The ignored `.env.local` and `node_modules/` folders should stay local.
6. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select your branch and **/docs**, then save.
7. Open the address shown in Pages settings. Check navigation, enquiry links, video playback and the map on a phone.

Repeat the build and copy step whenever content changes. For other static hosts, use `npm run build` as the build command and `dist` as the output directory. Configure the public URL and base path before building.

## Notes

- The two film players load only when clicked. YouTube must permit embedding for playback to work. The watch links remain available.
- Google Maps and YouTube are external services and need an internet connection.
- The WhatsApp and call links use the supplied phone number. Replace it with the company’s real number before launch.
- Social links are hidden until verified URLs are added.
- The site includes keyboard focus styles, a skip link, reduced motion support, labelled form fields and keyboard dismissible dialogs.

## Verification

The TypeScript check and Vite production build completed successfully. The production preview was inspected at 1280, 768 and 390 pixels wide. Mobile navigation, service enquiry selection, form validation and portfolio filtering were checked in the browser. No console errors or warnings were observed during that session. External video playback, map results and message delivery depend on the respective services and were not verified.
