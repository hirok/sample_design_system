/* こどもの工作アトリエ「ぺたぺた」LP */
(function () {
  'use strict';

  /* ---------- スマホのメニュー ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var navList = document.getElementById('nav-list');

  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'メニューをとじる' : 'メニューをひらく');
    navList.classList.toggle('is-open', open);
  }

  if (menuBtn && navList) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav')) setMenu(false);
    });
  }

  /* ---------- FAQ アコーディオン（星が回る） ---------- */
  document.querySelectorAll('.faq__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.closest('.faq').classList.toggle('is-open', open);
    });
  });

  /* ---------- 予約フォーム（ダミー送信） ---------- */
  var form = document.getElementById('reserve-form');
  var thanks = document.getElementById('thanks');
  var back = document.getElementById('thanks-back');
  var dateInput = document.getElementById('f-date');

  if (dateInput) {
    var t = new Date();
    t.setDate(t.getDate() + 1);
    var pad = function (n) { return String(n).padStart(2, '0'); };
    dateInput.min = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
  }

  function check(field) {
    var ok = field.value.trim() !== '';
    var err = document.getElementById(field.id + '-err');
    field.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) err.hidden = ok;
    return ok;
  }

  if (form) {
    var required = Array.prototype.slice.call(form.querySelectorAll('[required]'));

    required.forEach(function (field) {
      field.addEventListener('change', function () {
        if (field.getAttribute('aria-invalid') === 'true') check(field);
      });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') check(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      required.forEach(function (field) {
        if (!check(field) && !firstBad) firstBad = field;
      });
      if (firstBad) {
        firstBad.focus();
        return;
      }
      form.hidden = true;
      thanks.hidden = false;
      document.getElementById('thanks-title').focus();
    });

    back.addEventListener('click', function () {
      form.reset();
      required.forEach(function (field) {
        field.removeAttribute('aria-invalid');
        var err = document.getElementById(field.id + '-err');
        if (err) err.hidden = true;
      });
      thanks.hidden = true;
      form.hidden = false;
      document.getElementById('f-name').focus();
    });
  }
})();
