import type { Plugin } from 'vite';
import { profile, projects, experience, type Project } from '../src/data/portfolio';

const origin = 'https://sulav-portfolio-gamma.vercel.app';
const brand = "Sulav's Netflix";
const name = profile.fullName;
const homeTitle = `${brand} | ${name}, Graphic Designer`;
const homeDescription = 'Sulav Ghimire is a graphic designer and illustrator in Irving, Texas. Explore his portfolio of branding, mobile game art, and social media design.';
const homeImage = '/assets/og-image.jpg';
const person = { '@type': 'Person', '@id': `${origin}/#sulav-ghimire`, name, url: `${origin}/`, jobTitle: profile.role, sameAs: [profile.links.linkedin] };
const projectPath = (project: Project) => `/work/${project.id}`;

const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
const json = (value: object) => JSON.stringify(value).replace(/</g, '\\u003c');
const list = (items: string[]) => `<ul>${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;

const pageStyles = `<style>
  .portfolio-page { color-scheme: dark; background: #07070a; color: #f4f1ec; font: 1rem/1.6 system-ui, sans-serif; margin: 0; }
  .portfolio-content { max-width: 64rem; margin: auto; padding: clamp(1.25rem, 5vw, 4rem); }
  .portfolio-content h1 { font-size: clamp(2rem, 6vw, 4rem); line-height: 1.1; margin-block: 1rem; }
  .portfolio-content a { color: #ff9aab; text-decoration: underline; text-underline-offset: .2em; }
  .portfolio-content img { display: block; width: min(100%, 28rem); height: auto; border-radius: .8rem; }
  .portfolio-content figure { margin: 1.5rem 0; }
  .portfolio-content figcaption { color: #c9bfc1; font-size: .9rem; }
</style>`;

function metadata(title: string, description: string, path: string, image: string, alt: string, type = 'website') {
  return `<title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${origin}${path}">
    <meta property="og:site_name" content="${escape(brand)}">
    <meta property="og:type" content="${type}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:url" content="${origin}${path}">
    <meta property="og:image" content="${origin}${image}">
    <meta property="og:image:alt" content="${escape(alt)}">
    <meta name="twitter:card" content="summary_large_image">`;
}

function projectLinks(items: Project[]) {
  return `<ul>${items.map(project => `<li><a href="${projectPath(project)}">${escape(project.title)}</a> ${escape(project.logline)}</li>`).join('')}</ul>`;
}

const homeContent = `<main class="portfolio-content portfolio-page">
  <h1>${escape(name)} — Graphic Designer &amp; Illustrator</h1>
  <p>${escape(profile.intro)}</p>
  <section id="originals"><h2>Graphic Design Projects</h2>${projectLinks(projects)}</section>
  <section id="about"><h2>Design Experience</h2>${list(experience.map(job => `${job.role} at ${job.company} · ${job.period}`))}</section>
  <section id="contact"><h2>Contact</h2><p><a href="mailto:${escape(profile.email)}">Email Sulav</a> · <a href="${escape(profile.links.linkedin)}">LinkedIn</a> · <a href="${profile.resumePdf}">Download résumé</a></p></section>
</main>`;

function caseStudy(project: Project) {
  const path = projectPath(project);
  const role = project.genre.split(' • ')[0];
  const title = `${project.title} | ${role} by ${name}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    url: origin + path,
    description: project.logline,
    image: origin + project.poster,
    author: person,
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${metadata(title, project.logline, path, project.poster, project.posterAlt, 'article')}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${pageStyles}
<script type="application/ld+json">${json(schema)}</script>
</head>
<body class="portfolio-page">
<main class="portfolio-content">
  <nav aria-label="Portfolio"><a href="/#originals">Back to portfolio projects</a></nav>
  <article>
    <h1>${escape(project.title)}</h1>
    <p>${escape(project.genre)} · ${escape(project.year)} · ${escape(name)}</p>
    <p>${escape(project.logline)}</p>
    <figure><img src="${project.poster}" alt="${escape(project.posterAlt)}" width="805" height="1200" decoding="async"><figcaption>Illustrative project cover</figcaption></figure>
    <h2>Sulav’s contribution</h2>
    ${list(project.build)}
    <h2>Tools and disciplines</h2>
    <p>${escape(project.stack.join(' · '))}</p>
    <h2>Project details</h2>
    ${list(project.metrics.map(metric => `${metric.value} ${metric.label}`))}
  </article>
  <nav aria-label="Related projects"><h2>More design projects</h2>${projectLinks(projects.filter(item => item !== project))}</nav>
</main>
</body>
</html>`;
}

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...projects.map(projectPath)].map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`;

export function portfolioPages(): Plugin {
  return {
    name: 'portfolio-pages',
    transformIndexHtml(html) {
      const schema = { '@context': 'https://schema.org', '@type': 'ProfilePage', name: homeTitle, url: `${origin}/`, mainEntity: person };
      const head = metadata(homeTitle, homeDescription, '/', homeImage, `Portrait and portfolio title for ${name}`);
      return html
        .replace('<!-- portfolio-metadata -->', () => `${head}\n${pageStyles}\n<script type="application/ld+json">${json(schema)}</script>`)
        .replace('<!-- portfolio-content -->', () => homeContent);
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = (request as { url?: string }).url?.split('?')[0];
        const project = projects.find(item => projectPath(item) === path);
        if (!project) return next();
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(caseStudy(project));
      });
    },
    generateBundle() {
      for (const project of projects) {
        this.emitFile({ type: 'asset', fileName: `work/${project.id}.html`, source: caseStudy(project) });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}
