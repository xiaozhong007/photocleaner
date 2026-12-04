const redditSource = 'reddit-similar';
const redditAppStoreURL = 'https://apps.apple.com/app/apple-store/id6760967181?pt=127903384&ct=reddit-similar&mt=8';
const source = new URLSearchParams(window.location.search).get('from');

if (source === redditSource) {
  document.querySelectorAll('[data-store-download]').forEach((link) => {
    link.href = redditAppStoreURL;
  });
}
