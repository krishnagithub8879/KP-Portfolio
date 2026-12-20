# Krishna Prajapati — Portfolio

Personal portfolio of Krishna Prajapati, a Full Stack Web Developer and Computer Engineering student based in Mumbai, India, open to internship opportunities.

**Live site:** https://krishnagithub8879.github.io/KP-Portfolio/

## Features

- Responsive dark glassmorphism design for desktop, tablet, and mobile
- Sticky navigation with active-section highlighting and a mobile menu
- Data-driven project cards with category filter tabs
- Featured project: **JalSetu**, a MERN-stack citizen water-issue reporting and tracking platform
- Animated skill meters, scroll-reveal animations, and floating technology badges
- Accessible semantic landmarks, skip link, labelled form controls, visible focus states, and reduced-motion support
- Contact form with client-side validation, Formspree support, and a pre-filled email fallback
- SEO and social metadata with canonical URL, Open Graph, and Twitter cards

## Tech stack

HTML5 · CSS3 · Vanilla JavaScript · GitHub Pages · Formspree

No frameworks or build step are required. The site deploys directly from the repository.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── favicon.svg
│   ├── krishna-prajapati-studio-portrait.png
│   ├── og-image.jpg
│   ├── Krishna-Prajapati-Resume.pdf
│   └── jalsetu-preview.webp
└── README.md
```

`Krishna-Prajapati-Resume.pdf` is included in the repository. `jalsetu-preview.webp` remains optional; the JalSetu card falls back to its gradient panel when the screenshot is absent.

## Local setup

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or serve the folder with a static server:

   ```bash
   python3 -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

Edit page content in `index.html`, styles in `css/style.css`, and project data and interactions in `js/main.js`.

## Customize

### Add a resume

Add `assets/Krishna-Prajapati-Resume.pdf`. The hero resume link points to that file and downloads it through the browser.

### Add a JalSetu screenshot

Add `assets/jalsetu-preview.webp`. The project card uses `object-fit: cover` and falls back to its navy gradient panel when the image is absent.

### Add a project

Add an object to the `projects` array in `js/main.js`:

```js
{
  title: 'Project name',
  category: 'Web Application',
  meta: 'WEB APPLICATION',
  description: 'One concise sentence about the project.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/username/repository',
  featured: false
}
```

Use `Web Application` or `Learning / In progress` for `category` to keep the project under an existing filter tab.

### Connect the contact form

The contact form uses `https://formspree.io/f/your-form-id` as a placeholder.

1. Create a form at [formspree.io](https://formspree.io).
2. Replace the placeholder in the `action` attribute of `#contact-form` in `index.html`.
3. Test a submission from the deployed site.

Until the endpoint is configured, the form validates its fields and opens a pre-filled email to `prajapatikrishna435@gmail.com`.

## Deploy with GitHub Pages

1. Push this repository to the `main` branch.
2. Open the repository on GitHub and select **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for the deployment to finish. The Pages URL appears in the Pages settings.

```bash
git add index.html css/style.css js/main.js README.md assets/
git commit -m "Update portfolio"
git push origin main
```

## Roadmap

- [x] Add a one-page resume PDF
- [ ] Add project screenshots
- [ ] Connect the contact form to Formspree
- [ ] Add more project case studies
- [ ] Add a certifications section with verified links

## Contact

- Email: [prajapatikrishna435@gmail.com](mailto:prajapatikrishna435@gmail.com)
- GitHub: https://github.com/krishnagithub8879
- LinkedIn: https://www.linkedin.com/in/krishna-prajapati-343852296
