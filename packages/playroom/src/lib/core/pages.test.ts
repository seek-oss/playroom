import { describe, expect, it } from 'vitest';

import { type Page, pages, renderPage } from './pages.ts';

const getPage = (name: Page['name']) => {
  const page = pages.find((p) => p.name === name);
  if (!page) {
    throw new Error(`No ${name} page`);
  }
  return page;
};

const getHead = (html: string) =>
  html.slice(html.indexOf('<head>'), html.indexOf('</head>'));

describe('renderPage', () => {
  it('should render the frame page without editor fonts or a base tag', () => {
    expect(renderPage(getPage('frame'), { title: 'Ignored', baseUrl: '/x/' }))
      .toMatchInlineSnapshot(`
        "<!doctype html>
        <html>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width,initial-scale=1" />
            <title>Playroom Frame</title>
          </head>
          <body></body>
        </html>
        "
      `);
  });

  it('should include the config title and a base tag on the index page', () => {
    const head = getHead(
      renderPage(getPage('index'), { title: 'Design System', baseUrl: '/x/' }),
    );

    expect(head).toContain('<title>Playroom | Design System</title>');
    expect(head).toContain('<base href="/x/" />');
    expect(head).toContain('@font-face');
  });

  it('should render an empty base tag on the index page by default', () => {
    expect(getHead(renderPage(getPage('index'), {}))).toContain(
      '<base href="" />',
    );
  });

  it('should not include a base tag on the preview page', () => {
    const head = getHead(
      renderPage(getPage('preview'), { title: 'Ignored', baseUrl: '/x/' }),
    );

    expect(head).toContain('<title>Playroom Preview</title>');
    expect(head).not.toContain('<base');
    expect(head).toContain('@font-face');
  });

  it('should escape the title and base url', () => {
    const head = getHead(
      renderPage(getPage('index'), {
        title: '</title><script>',
        baseUrl: '"><script>',
      }),
    );

    expect(head).toContain(
      '<title>Playroom | &lt;/title&gt;&lt;script&gt;</title>',
    );
    expect(head).toContain('<base href="&quot;&gt;&lt;script&gt;" />');
  });
});
