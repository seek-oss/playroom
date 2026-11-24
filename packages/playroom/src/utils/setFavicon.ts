import faviconInvertedPath from '#static/favicon-inverted.png';
import faviconPath from '#static/favicon.png';

export const setFavicon = () => {
  const selectedElement = document.head.querySelector('link[rel="icon"]');
  const favicon = window.matchMedia('(prefers-color-scheme: dark)').matches
    ? faviconInvertedPath
    : faviconPath;

  if (selectedElement) {
    selectedElement.setAttribute('href', favicon);
  }
};
