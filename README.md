# Krishna Prajapati Portfolio

A responsive, single-page developer portfolio built with semantic HTML5, CSS3, and vanilla JavaScript. It deploys directly to GitHub Pages with no build step.

## Local setup

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or serve the folder with any static server.
3. Edit content in `index.html`, styles in `css/style.css`, and project data/interactions in `js/main.js`.

## Add your resume

Drop your PDF at `assets/Krishna-Prajapati-Resume.pdf`. The hero and navigation Resume links already point to that path and use the browser download behavior.

## Add a new project

Open `js/main.js` and add an object to the `projects` array:

```js
{
  title: 'Project name',
  label: 'PROJECT / STACK',
  description: 'One concise sentence about the project.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/username/repository',
  featured: false
}
```

Set `featured: true` only for the project you want to show with the JalSetu-style visual treatment. Cards render from this array automatically.

## Deploy with GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. Open the repository on GitHub and choose **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and the **/(root)** folder, then click **Save**.
5. Wait for deployment to finish. The Pages URL appears in Settings → Pages.

The form uses a validated `mailto:` fallback, so it works on a static host without a backend. For production submissions, replace it with a Formspree endpoint.

## Suggested next improvements

1. Add a downloadable, one-page resume PDF.
2. Add a certifications section with verified certificate links.
3. Add a dedicated project screenshot for each real project.
4. Connect the form to Formspree or another serverless form provider.
5. Add a dark/light theme toggle while preserving the current dark default.
