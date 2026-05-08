const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const indexHtml = fs.readFileSync(path.join(__dirname, '../extension/index.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(__dirname, '../extension/style.css'), 'utf8');

test('middle content is split into bookmarks left and open tabs right', () => {
  const layoutStart = indexHtml.indexOf('id="middleLayout"');
  const bookmarksColumn = indexHtml.indexOf('id="bookmarksColumn"');
  const openTabsColumn = indexHtml.indexOf('id="openTabsColumn"');
  const footerStart = indexHtml.indexOf('<footer>');

  assert.notEqual(layoutStart, -1);
  assert.ok(layoutStart < bookmarksColumn);
  assert.ok(bookmarksColumn < openTabsColumn);
  assert.ok(openTabsColumn < footerStart);
  assert.match(styleCss, /\.middle-layout\s*\{/);
  assert.match(styleCss, /\.bookmarks-column\s*\{/);
  assert.match(styleCss, /\.open-tabs-column\s*\{/);
});
