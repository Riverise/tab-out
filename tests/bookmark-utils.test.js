const test = require('node:test');
const assert = require('node:assert/strict');

const {
  findBookmarksBarNode,
  getBookmarkFaviconUrl,
  normalizeBookmarksBar,
} = require('../extension/bookmark-utils.js');

test('finds the Chrome bookmarks bar node by id', () => {
  const tree = [{
    id: '0',
    title: '',
    children: [
      { id: '2', title: 'Other Bookmarks', children: [] },
      { id: '1', title: 'Bookmarks Bar', children: [{ id: '10', title: 'ChatGPT', url: 'https://chatgpt.com/' }] },
    ],
  }];

  const bar = findBookmarksBarNode(tree);

  assert.equal(bar.id, '1');
  assert.equal(bar.children[0].title, 'ChatGPT');
});

test('normalizes top-level bookmarks and folder groups', () => {
  const bookmarksBar = {
    id: '1',
    title: 'Bookmarks Bar',
    children: [
      { id: '10', title: 'ChatGPT', url: 'https://chatgpt.com/' },
      {
        id: '20',
        title: 'AI',
        children: [
          { id: '21', title: 'Claude', url: 'https://claude.ai/' },
          {
            id: '22',
            title: 'Research',
            children: [
              { id: '23', title: 'arXiv', url: 'https://arxiv.org/' },
            ],
          },
        ],
      },
      { id: '30', title: 'Empty Folder', children: [] },
    ],
  };

  const normalized = normalizeBookmarksBar(bookmarksBar, { folderPreviewLimit: 1 });

  assert.deepEqual(normalized.links.map(link => link.title), ['ChatGPT']);
  assert.equal(normalized.links[0].domain, 'chatgpt.com');
  assert.deepEqual(normalized.folders.map(folder => folder.title), ['AI']);
  assert.equal(normalized.folders[0].totalLinks, 2);
  assert.deepEqual(normalized.folders[0].previewLinks.map(link => link.title), ['Claude']);
  assert.equal(normalized.folders[0].hiddenCount, 1);
});

test('uses bundled xiaohongshu icon for RedSearch bookmarks', () => {
  const iconUrl = getBookmarkFaviconUrl('https://www.xiaohongshu.com/explore');

  assert.equal(iconUrl, 'icons/redsearch.svg');
});
