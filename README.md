# README Anchor Checker

![Screenshot of the example running in the browser](docs/preview.png)

Check same-page links in GitHub Markdown and find anchors that have no matching heading.

[Live demo](https://skdas20.github.io/readme-anchor-checker/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Check anchors**. The report identifies the missing setup link and lists the headings it recognized.

## Features

- Checks inline links to headings and recognizes repeated heading names.
- Skips fenced code blocks.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## How do I run the empty README browser test?

After `npm run build`, serve the repository root (not just `out/`) with
`python -m http.server 8000 --bind 127.0.0.1`. Open
[the browser test](http://127.0.0.1:8000/tests/empty-readme.html).
It should show **PASS** above the app after checking a blank README and
clearing a README with a broken link.

## FAQ

**What are the limits?** Supports ordinary inline links and ATX headings. Reference links, custom HTML anchors, and every GitHub rendering edge case are outside this checker.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/readme-anchor-checker/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
