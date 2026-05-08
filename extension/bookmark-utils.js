/* Helpers for turning Chrome's bookmark tree into render-ready data. */
(function initBookmarkUtils(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.TabOutBookmarks = api;
  }
}(typeof globalThis !== 'undefined' ? globalThis : null, function buildBookmarkUtils() {
  'use strict';

  function findNodeById(node, id) {
    if (!node) return null;
    if (node.id === id) return node;
    for (const child of node.children || []) {
      const match = findNodeById(child, id);
      if (match) return match;
    }
    return null;
  }

  function findBookmarksBarNode(tree) {
    const root = Array.isArray(tree) ? tree[0] : tree;
    if (!root) return null;

    const byId = findNodeById(root, '1');
    if (byId) return byId;

    return (root.children || [])[0] || null;
  }

  function getBookmarkDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  }

  function getBookmarkFaviconUrl(url, size = 16) {
    const domain = getBookmarkDomain(url);
    if (!domain) return '';

    if (domain === 'xiaohongshu.com') {
      return 'icons/redsearch.svg';
    }

    return `https://www.google.com/s2/favicons?domain=${domain}&sz=${size}`;
  }

  function normalizeBookmarkLink(node) {
    if (!node || !node.url) return null;
    return {
      id: node.id,
      title: node.title || node.url,
      url: node.url,
      domain: getBookmarkDomain(node.url),
    };
  }

  function collectBookmarkLinks(node) {
    if (!node) return [];

    if (node.url) {
      const link = normalizeBookmarkLink(node);
      return link ? [link] : [];
    }

    return (node.children || []).flatMap(child => collectBookmarkLinks(child));
  }

  function normalizeBookmarkFolder(node, folderPreviewLimit) {
    const links = collectBookmarkLinks(node);
    if (links.length === 0) return null;

    return {
      id: node.id,
      title: node.title || 'Untitled folder',
      links,
      previewLinks: links.slice(0, folderPreviewLimit),
      totalLinks: links.length,
      hiddenCount: Math.max(0, links.length - folderPreviewLimit),
    };
  }

  function normalizeBookmarksBar(bookmarksBarNode, options = {}) {
    const folderPreviewLimit = options.folderPreviewLimit || 6;
    const result = {
      links: [],
      folders: [],
      totalLinks: 0,
    };

    for (const child of bookmarksBarNode?.children || []) {
      if (child.url) {
        const link = normalizeBookmarkLink(child);
        if (link) result.links.push(link);
        continue;
      }

      const folder = normalizeBookmarkFolder(child, folderPreviewLimit);
      if (folder) result.folders.push(folder);
    }

    result.totalLinks = result.links.length + result.folders.reduce((sum, folder) => sum + folder.totalLinks, 0);
    return result;
  }

  return {
    findBookmarksBarNode,
    getBookmarkFaviconUrl,
    normalizeBookmarksBar,
  };
}));
