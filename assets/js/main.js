/* ==========================================================================
   Store And Link : interactions légères de la vitrine (aucune dépendance)
   Le site fonctionne sans JavaScript : ce fichier ne fait qu'ajouter
   la bascule de vue, le menu mobile, les onglets FAQ, la visionneuse
   et le lien mailto pré-rempli.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Bascule Commerçant / Technique ---------- */
  var viewButtons = document.querySelectorAll('[data-view-target]');

  function setView(view) {
    root.setAttribute('data-view', view);
    viewButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-view-target') === view));
    });
    try {
      window.localStorage.setItem('vitrine-view', view);
    } catch (err) {
      /* Stockage indisponible (navigation privée, blocage) : on ignore. */
    }
  }

  viewButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setView(btn.getAttribute('data-view-target'));
    });
  });

  try {
    var saved = window.localStorage.getItem('vitrine-view');
    if (saved === 'merchant' || saved === 'tech') {
      setView(saved);
    }
  } catch (err) {
    /* Pas de préférence mémorisée. */
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target instanceof HTMLAnchorElement) {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Onglets FAQ (Commerçants / Techniques) ---------- */
  var faqTabs = Array.prototype.slice.call(document.querySelectorAll('.faq-tab'));

  function selectFaqTab(tab) {
    faqTabs.forEach(function (other) {
      var isSelected = other === tab;
      other.setAttribute('aria-selected', String(isSelected));
      other.tabIndex = isSelected ? 0 : -1;
      var panel = document.getElementById(other.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !isSelected;
      }
    });
    tab.focus();
  }

  faqTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectFaqTab(tab);
    });
    tab.addEventListener('keydown', function (event) {
      var step = 0;
      if (event.key === 'ArrowRight') step = 1;
      if (event.key === 'ArrowLeft') step = -1;
      if (event.key === 'Home') step = -index;
      if (event.key === 'End') step = faqTabs.length - 1 - index;
      if (step === 0) return;
      event.preventDefault();
      var next = faqTabs[(index + step + faqTabs.length) % faqTabs.length];
      selectFaqTab(next);
    });
  });

  /* ---------- Visionneuse de captures ---------- */
  var dialog = document.getElementById('zoom-dialog');
  var zoomImg = document.getElementById('zoom-img');
  var zoomCaption = document.getElementById('zoom-caption');
  var shots = document.querySelectorAll('.shot[data-zoom], .hero-zoom[data-zoom]');

  if (dialog && zoomImg && zoomCaption && typeof dialog.showModal === 'function') {
    shots.forEach(function (shot) {
      shot.addEventListener('click', function () {
        var src = shot.getAttribute('data-zoom');
        var caption = shot.getAttribute('data-caption') || '';
        /* Si la capture n'existe pas encore, on ouvre quand même la légende. */
        zoomImg.onerror = function () {
          zoomImg.removeAttribute('src');
          zoomImg.alt = (isEn() ? 'Screenshot to add: ' : 'Capture à ajouter : ') + src;
        };
        zoomImg.alt = caption;
        zoomImg.src = src;
        zoomCaption.textContent = caption;
        dialog.showModal();
      });
    });

    /* Clic sur le fond de la visionneuse = fermeture. */
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  } else {
    /* Navigateur sans <dialog> : on ouvre l'image dans un nouvel onglet. */
    shots.forEach(function (shot) {
      shot.addEventListener('click', function () {
        window.open(shot.getAttribute('data-zoom'), '_blank', 'noopener');
      });
    });
  }

  /* ---------- Langue de la page (fr par défaut, en pour la version anglaise) ---------- */
  function isEn() {
    return document.documentElement.lang === 'en';
  }

  /* ---------- Formulaire : mailto pré-rempli ---------- */
  var form = document.getElementById('contact-form');
  var mailtoLink = document.getElementById('mailto-link');
  var formNote = document.getElementById('form-note');

  function buildMailto(data) {
    var to = 'daniel.landau@outlook.com';
    var labels = isEn() ? ['Name: ', 'Company: ', 'Email: '] : ['Nom : ', 'Commerce : ', 'Email : '];
    var subject = isEn() ? 'Demo request: Store And Link' : 'Demande de démo Store And Link';
    var body = [
      labels[0] + (data.name || ''),
      labels[1] + (data.company || ''),
      labels[2] + (data.email || ''),
      '',
      data.message || ''
    ].join('\n');
    return 'mailto:' + to +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  if (form && mailtoLink) {
    mailtoLink.addEventListener('click', function (event) {
      var data = {
        name: form.elements.name.value.trim(),
        company: form.elements.company.value.trim(),
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim()
      };
      mailtoLink.href = buildMailto(data);
      if (formNote) {
        formNote.textContent = isEn() ? 'Your email app opens with the message pre-filled.' : 'Votre messagerie s\'ouvre avec le message pré-rempli.';
      }
    });

    form.addEventListener('submit', function () {
      if (formNote) {
        formNote.textContent = isEn() ? 'Sending…' : 'Envoi en cours…';
      }
    });
  }
})();
