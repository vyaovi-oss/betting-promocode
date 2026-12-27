/* =========================================================
   betting-promocode.info : script commun à toutes les pages
   👉 Pour changer un lien, le code ou les bannières :
      modifie seulement CONFIG ci-dessous.
   ========================================================= */
(function () {
  var CONFIG = {
    gtm: 'GTM-PDXKSCQW',
    code: 'FAPRONO',
    whatsapp: 'https://whatsapp.com/channel/0029Vb8ndj9GufIrQJ6QW42e',
    bookmakers: {
      // Lien 1xBet dédié à betting-promocode.info
      '1xbet':  { nom: '1xBet',  url: 'https://reffpa.com/L?tag=d_6548262m_97c_&site=6548262&ad=97' },
      'melbet': { nom: 'Melbet', url: 'https://refpa3665.com/L?tag=d_6453433m_59775c_&site=6453433&ad=59775' },
      // 1Win est prêt mais n'est affiché sur aucune page (licences à vérifier)
      '1win':   { nom: '1Win',   url: 'https://lkdd.cc/543b26' }
    },
    // Bannières 1xBet : pour en changer, mets le nouveau nom de fichier ici
    bannieres: {
      hautOrdi:   '1xbet-app-1040x60.png',   // bande en haut, ordinateur
      hautMobile: '1xbet-app-480x60.png',    // bande en haut, mobile
      carre:      '1xbet-free-bet.jpg'       // grande bannière dans la page
    }
  };

  /* ---------- 1. Google Tag Manager / Analytics ---------- */
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var g = document.createElement('script');
  g.async = true;
  g.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONFIG.gtm;
  document.head.appendChild(g);

  var PAGE = document.body.getAttribute('data-page') || location.pathname;
  function suivre(evenement, bookmaker, emplacement) {
    (function () { window.dataLayer.push(arguments); })('event', evenement, { send_to: 'G-FWNY2P4MQJ', Bookmaker: bookmaker, Emplacement: emplacement, Page: PAGE });
  }
  function element(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.firstElementChild;
  }

  /* ---------- 2. Blocs ajoutés automatiquement ---------- */
  // Bande en haut : <div data-strip="haut"></div>
  document.querySelectorAll('[data-strip]').forEach(function (box) {
    box.appendChild(element('<a class="strip" data-bk="1xbet" data-pos="banniere-' + box.getAttribute('data-strip') + '"><picture>' +
      '<source media="(max-width:700px)" srcset="' + CONFIG.bannieres.hautMobile + '" width="960" height="120">' +
      '<img src="' + CONFIG.bannieres.hautOrdi + '" width="2080" height="120" alt="1xBet: register on the app"></picture></a>'));
  });

  // Grande bannière : <div data-banner="nom-emplacement"></div>
  document.querySelectorAll('[data-banner]').forEach(function (box) {
    box.appendChild(element('<a class="offer" data-bk="1xbet" data-pos="banniere-' + box.getAttribute('data-banner') + '">' +
      '<img src="' + CONFIG.bannieres.carre + '" width="900" height="900" loading="lazy" alt="1xBet free bet offer">' +
      '<div><strong>Register with code ' + CONFIG.code + '</strong><p>18+. The offer and its terms depend on your country. ' +
      'Check them on 1xBet before you deposit.</p><span class="btn go">Go to 1xBet</span></div></a>'));
  });

  // Encart mobile après la 1re partie d'un article : <div data-inset></div>
  document.querySelectorAll('[data-inset]').forEach(function (box) {
    box.appendChild(element('<aside class="inset">Your promo code: <b>' + CONFIG.code + '</b>' +
      '<button class="btn dark" type="button" data-copy="encart-article">Copy the code</button>' +
      '<a class="btn go" data-bk="1xbet" data-pos="encart-article">Sign up on 1xBet</a></aside>'));
  });

  // Barre collée en bas sur mobile (sauf si <body data-nobar>)
  if (!document.body.hasAttribute('data-nobar')) {
    document.body.appendChild(element('<div class="bar" role="region" aria-label="Promo code"><div>Promo code, 18+<b>' + CONFIG.code + '</b></div>' +
      '<button class="btn cp" type="button" data-copy="barre-mobile">Copy</button>' +
      '<a class="btn go" data-bk="1xbet" data-pos="barre-mobile">Get bonus</a></div>'));
    document.body.classList.add('has-bar');
  }

  // Message après la copie du code
  var toast = element('<div class="toast" role="status" hidden><p></p><button class="x" type="button" aria-label="Close">×</button>' +
    '<a class="btn go" data-bk="1xbet" data-pos="apres-copie">Sign up on 1xBet</a></div>');
  document.body.appendChild(toast);
  toast.querySelector('.x').addEventListener('click', function () { toast.hidden = true; });
  function message(t) { toast.querySelector('p').textContent = t; toast.hidden = false; }

  /* ---------- 3. Liens affiliés : <a data-bk="1xbet" data-pos="haut"> ---------- */
  document.querySelectorAll('a[data-bk]').forEach(function (a) {
    var bk = CONFIG.bookmakers[a.getAttribute('data-bk')];
    if (!bk) return;
    a.href = bk.url;
    a.target = '_blank';
    a.rel = 'sponsored nofollow noopener';
    a.addEventListener('click', function () { suivre('clic_affilie', bk.nom, a.getAttribute('data-pos') || 'inconnu'); });
  });

  /* ---------- 4. Copier le code : <button data-copy="haut"> ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ok = function () { message('Code ' + CONFIG.code + ' copied. Paste it in the promo code field.'); };
      var non = function () { message('Your code is ' + CONFIG.code + '. Type it in the promo code field.'); };
      try { navigator.clipboard.writeText(CONFIG.code).then(ok, non); } catch (e) { non(); }
      suivre('copie_code', 'Tous', b.getAttribute('data-copy'));
    });
  });

  /* ---------- 5. WhatsApp : <a data-wa="pied"> ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = CONFIG.whatsapp; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () { suivre('clic_whatsapp', 'WhatsApp', a.getAttribute('data-wa')); });
  });
})();
