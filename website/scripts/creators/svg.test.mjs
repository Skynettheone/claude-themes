import assert from "node:assert/strict";
import { test } from "node:test";
import { checkSvg } from "./svg.mjs";

const svg = (inside, attributes = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" ${attributes}>${inside}</svg>`;

test("an animated scene passes", () => {
  const scene = svg(
    `<style>.a{animation:move 4s steps(6) infinite}@keyframes move{to{transform:translateX(9px)}}</style>
     <defs><linearGradient id="g"><stop offset="0" stop-color="#123"/></linearGradient></defs>
     <g class="a"><rect width="9" height="9" fill="url(#g)"/><use href="#g"/><use xlink:href='#g'/></g>
     <text x="1" y="9">on air</text><animate attributeName="x" to="4" dur="2s"/>`,
    'xmlns:xlink="http://www.w3.org/1999/xlink"',
  );
  assert.deepEqual(checkSvg(scene), []);
  assert.deepEqual(checkSvg('<?xml version="1.0"?>\n' + scene), []);
});

const refused = {
  "a script": svg("<script>alert(1)</script>"),
  "a script in capitals": svg("<SCRIPT>alert(1)</SCRIPT>"),
  "a script with a prefix": svg("<svg:script>alert(1)</svg:script>"),
  "an event handler": svg("", 'onload="alert(1)"'),
  "an event handler after a slash": svg('<rect/onclick="alert(1)"/>'),
  "embedded HTML": svg("<foreignObject><p>hi</p></foreignObject>"),
  "a frame": svg("<iframe src='#a'/>"),
  "a link": svg('<a href="https://example.com"><rect/></a>'),
  "an outside picture": svg('<image href="https://example.com/a.png"/>'),
  "a data picture": svg('<image href="data:image/svg+xml;base64,AA"/>'),
  "an outside use": svg('<use xlink:href="other.svg#a"/>'),
  "an unquoted outside link": svg("<use href=other.svg#a />"),
  "an outside style import": svg("<style>@import 'a.css';</style>"),
  "an escaped style import": svg("<style>@\\69mport 'a.css';</style>"),
  "an outside url": svg("<style>a{fill:url( 'https://x.com/a')}</style>"),
  "an outside font": svg("<style>@font-face{src:url(//x.com/f)}</style>"),
  "a javascript link": svg('<use href="java&#115;cript:alert(1)"/>'),
  "a document type": "<!DOCTYPE svg [<!ENTITY x 'y'>]>" + svg("&x;"),
  "a style sheet instruction":
    '<?xml-stylesheet href="https://x.com/a.css"?>' + svg(""),
  "an animated link": svg('<set attributeName="href" to="https://x.com"/>'),
  "a script between comment marks in CDATA": svg(
    "<style><![CDATA[ <!-- ]]></style><script>alert(1)</script><style><![CDATA[ --> ]]></style>",
  ),
  "character codes in a style": svg(
    '<style>@im&#112;ort "https://x.com/a.css";</style>',
  ),
};
for (const [title, text] of Object.entries(refused))
  test(`${title} is refused`, () => {
    assert.ok(checkSvg(text).length > 0);
  });
test("something that isn't an SVG is refused", () => {
  for (const text of ["", "hello", "<html></html>"])
    assert.match(checkSvg(text).join(), /isn't an SVG/);
});
