(() => {
  // Only send measurement data from the public site.
  const productionHosts = ['toldosportoseguro.com.br', 'www.toldosportoseguro.com.br'];
  if (!productionHosts.includes(window.location.hostname)) return;

  const analyticsId = 'G-M7H4JP6CVQ';
  const adsId = 'AW-17041498222';
  const whatsappHosts = ['wa.me', 'api.whatsapp.com'];

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', analyticsId);
  gtag('config', adsId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
  document.head.appendChild(tag);

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (link?.protocol !== 'https:' || !whatsappHosts.includes(link.hostname)) return;

    // The link itself opens WhatsApp, even if Google is blocked.
    gtag('event', 'conversion', {
      send_to: adsId + '/DLePCN2PucQdEO7Agr4_'
    });
  });
})();
