(() => {
  try {
    var h = location.hostname;
    if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1' || h === '[::1]') return;
    var map = {
      'ymy-restoration.pages.dev': 'ymy',
      'yigezi-life.pages.dev': 'yigezi',
      'mingqing-women-authors.pages.dev': 'mingqing',
      'zhuanshu-tools.pages.dev': 'zhuanshu',
      'shijing-guyin.pages.dev': 'shijing',
      'jiandu-han.pages.dev': 'jiandu',
      'digital-humanities-5mp.pages.dev': 'portal',
      'xiaohuan-playground.pages.dev': 'playground',
      'open-ai-film.pages.dev': 'film',
      'particle-rose-8t7.pages.dev': 'rose',
      'xingqiao-65q.pages.dev': 'xingqiao'
    };
    var site = map[h];
    if (!site) return;
    var send = function () {
      fetch('https://ymy-ai-guide.pages.dev/api/hit', {
        method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ p: location.pathname, s: site })
      }).catch(function () {});
    };
    if ('requestIdleCallback' in window) requestIdleCallback(send, { timeout: 3000 });
    else addEventListener('load', send, { once: true });
  } catch (e) {}
})();
