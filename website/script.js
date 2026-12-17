/* ==========================================================================
   NAUTIX · waitlist only. The page is complete without this file.
   Classic script: no modules, no build.
   ========================================================================== */
(function () {
  'use strict';

  /* ===== WAITLIST · the one place to plug in an email provider ===== */
  // Loops custom form endpoint (Loops → Forms → Custom form → endpoint URL).
  // Contract: return a Promise that resolves on success, rejects on failure.
  var LOOPS_FORM_ID = 'cmwtc0plg00wk0j14otf82zg9';
  function submitWaitlist(email) {
    return fetch('https://app.loops.so/api/newsletter-form/' + LOOPS_FORM_ID, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'email=' + encodeURIComponent(email)
    }).then(function (res) {
      if (res.status === 429) throw new Error('rate-limited');
      return res.json();
    }).then(function (data) {
      // Someone already on the list is a success from their point of view.
      if (data && (data.success || /already/i.test(data.message || ''))) return { ok: true };
      throw new Error((data && data.message) || 'signup failed');
    });
  }

  /* ===== FORMS ===== */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  Array.prototype.forEach.call(document.querySelectorAll('[data-waitlist]'), function (form) {
    var input = form.querySelector('input');
    var msg = form.querySelector('.join-msg');
    var done = form.querySelector('.join-done');
    var label = form.querySelector('.btn-label');
    var idle = label.textContent;

    function setState(state, text) {
      form.dataset.state = state;
      msg.textContent = text || '';
      if (state === 'error') input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }

    input.addEventListener('input', function () {
      if (form.dataset.state === 'error') setState('idle');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.dataset.state === 'loading') return;
      var email = input.value.trim();
      if (!email) { setState('error', form.dataset.msgEmpty); input.focus(); return; }
      if (!EMAIL.test(email)) { setState('error', form.dataset.msgInvalid); input.focus(); return; }
      setState('loading');
      label.textContent = form.dataset.labelLoading;
      submitWaitlist(email).then(function () {
        form.querySelector('[data-email]').textContent = email;
        setState('success');
        done.hidden = false;
        done.focus({ preventScroll: true });
      }, function () {
        setState('error', form.dataset.msgError);
      }).then(function () {
        label.textContent = idle;
      });
    });
  });
})();
