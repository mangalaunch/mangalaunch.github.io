'use strict';

(() => {
  function detectPlatform() {
    const hint = navigator.userAgentData?.platform?.toLowerCase();
    if (hint === 'android' || hint === 'windows') return hint;

    const agent = navigator.userAgent;
    if (/Windows Phone/i.test(agent)) return null;
    if (/Android/i.test(agent)) return 'android';
    if (/Windows NT/i.test(agent)) return 'windows';
    return null;
  }

  const requested = new URLSearchParams(location.search).get('platform');
  const platform = requested === 'android' || requested === 'windows' ? requested : detectPlatform();
  if (!platform) return;

  const link = document.getElementById(`download-${platform}`);
  const option = document.getElementById(platform);
  option.classList.add('download-selected');
  document.querySelector('.download-options').prepend(option);
  document.getElementById('download-status').hidden = false;
  // Start after the page has loaded so the download navigation cannot interrupt it.
  window.addEventListener('load', () => setTimeout(() => link.click(), 0), { once: true });
})();
