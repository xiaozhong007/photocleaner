const appStoreCampaigns = new Map([
  ['reddit-similar', 'https://apps.apple.com/app/apple-store/id6760967181?pt=127903384&ct=reddit-similar&mt=8'],
  ['instagram-bio', 'https://apps.apple.com/app/apple-store/id6760967181?pt=127903384&ct=instagram-bio&mt=8'],
]);
const source = new URLSearchParams(window.location.search).get('from');
const appStoreURL = appStoreCampaigns.get(source);

if (appStoreURL) {
  document.querySelectorAll('[data-store-download]').forEach((link) => {
    link.href = appStoreURL;
  });

  document.querySelectorAll('[data-keep-campaign]').forEach((link) => {
    const destination = new URL(link.href);
    destination.searchParams.set('from', source);
    link.href = destination.href;
  });
}
