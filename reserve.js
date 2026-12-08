// 来店予約・おといあわせフォーム（reserve.html 専用）
// 送信はダミー：サーバーには何も送らない。
(function () {
  'use strict';

  var form = document.getElementById('reserve-form');
  var done = document.getElementById('reserve-done');
  var doneTitle = document.getElementById('done-title');
  var backBtn = document.getElementById('done-back');

  var fields = {
    name: document.getElementById('f-name'),
    email: document.getElementById('f-email'),
    date: document.getElementById('f-date'),
    kids: document.getElementById('f-kids'),
    adults: document.getElementById('f-adults')
  };

  // 今日（端末の日付）より前は選べない
  function todayString() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  fields.date.min = todayString();

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 項目ごとのチェック。問題がなければ '' を返す
  var rules = {
    name: function (v) {
      return v.trim() ? '' : 'おなまえを いれてね';
    },
    email: function (v) {
      if (!v.trim()) return 'メールアドレスを いれてね';
      if (!EMAIL_RE.test(v.trim())) return 'メールアドレスの かたちを もういちど みてね（例：hanako@example.com）';
      return '';
    },
    date: function (v) {
      if (!v) return '日にちを えらんでね';
      if (v < todayString()) return 'きょうから あとの 日にちを えらんでね';
      return '';
    },
    kids: function (v) {
      return v ? '' : 'こどもの にんずうを えらんでね';
    }
  };

  function setError(key, message) {
    var input = fields[key];
    var field = input.closest('.field');
    var errorEl = document.getElementById(input.id + '-error');
    field.classList.toggle('is-error', Boolean(message));
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
    if (errorEl.textContent !== message) errorEl.textContent = message;
  }

  function check(key) {
    var message = rules[key](fields[key].value);
    setError(key, message);
    return message;
  }

  // 一度エラーになった項目は、直したそばから消す
  Object.keys(rules).forEach(function (key) {
    var input = fields[key];
    var handler = function () {
      if (input.closest('.field').classList.contains('is-error')) check(key);
    };
    input.addEventListener('input', handler);
    input.addEventListener('change', handler);
  });

  var WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

  function num(text) {
    var span = document.createElement('span');
    span.className = 'num';
    span.textContent = text;
    return span;
  }

  function fillDate(el, value) {
    var parts = value.split('-').map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    el.textContent = '';
    el.append(num(String(parts[0])), '年', num(String(parts[1])), '月', num(String(parts[2])), '日（' + WEEKDAYS[d.getDay()] + '）');
  }

  function fillCount(el, value) {
    el.textContent = '';
    el.append(num(value), 'にん');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var firstError = null;
    Object.keys(rules).forEach(function (key) {
      if (check(key) && !firstError) firstError = fields[key];
    });

    if (firstError) {
      firstError.focus();
      return;
    }

    fillDate(document.getElementById('done-date'), fields.date.value);
    fillCount(document.getElementById('done-kids'), fields.kids.value);
    fillCount(document.getElementById('done-adults'), fields.adults.value);

    form.hidden = true;
    done.hidden = false;
    doneTitle.focus();
  });

  // 「もどる」：入力した内容は残したまま入力画面へ
  backBtn.addEventListener('click', function () {
    done.hidden = true;
    form.hidden = false;
    fields.name.focus();
  });
})();
