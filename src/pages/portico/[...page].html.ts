import type { APIRoute } from 'astro';

// Keep the original published paths stable even as Tollarch adds new guides.
export function getStaticPaths() {
  const guides = [
    'api', 'architecture', 'comparison', 'connect-provider', 'inspect-request',
    'install', 'invariants', 'known-limitations', 'limits-and-billing',
    'member-setup', 'multi-replica', 'providers-and-clients', 'roadmap',
    'shared-budget', 'upgrade-and-backup',
  ];
  return ['', 'zh/'].flatMap(prefix =>
    ['index', ...guides.map(name => `site-docs/${name}`)].map(page => ({
      params: { page: prefix + page },
      props: {
        target: `https://tollarch.itseric.dev/${prefix}${page === 'index' ? '' : page + '.html'}`,
        lang: prefix ? 'zh-CN' : 'en',
      },
    })),
  );
}

// GitHub Pages serves static files. Preserve incoming guide anchors and queries.
export const GET: APIRoute = ({ props: { target, lang }, site }) => {
  const href = new URL(target, site).href;
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>Tollarch</title>
  <link rel="canonical" href="${href}">
  <script>location.replace("${href}" + location.search + location.hash)</script>
  <meta http-equiv="refresh" content="0;url=${href}">
</head>
<body><a href="${href}">${lang === 'en' ? 'Continue to Tollarch' : '前往 Tollarch'}</a></body>
</html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
