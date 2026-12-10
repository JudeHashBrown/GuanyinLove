/*
 * Community section: visitor count, readings-given count, and the
 * never-deleted feedback wall. Talks to /api/stats and /api/feedback.
 * Kept separate from app.js so the core oracle flow stays untouched.
 */
(function () {
  'use strict';

  var STATS_ENDPOINT = '/api/stats';
  var FEEDBACK_ENDPOINT = '/api/feedback';
  var VISITED_KEY = 'guanyin-oracle-visited-v1';

  var elements = {};

  function byId(id) {
    return document.getElementById(id);
  }

  function formatCount(value) {
    var n = Number(value) || 0;
    try {
      return n.toLocaleString('en-US');
    } catch (_e) {
      return String(n);
    }
  }

  function renderStats(data) {
    if (!data) return;
    if (elements.visitors) elements.visitors.textContent = formatCount(data.visitors);
    if (elements.readings) elements.readings.textContent = formatCount(data.readings);
  }

  function maybeRecordVisit() {
    var already;
    try {
      already = localStorage.getItem(VISITED_KEY);
    } catch (_e) {
      already = null;
    }
    if (already) return;
    fetch(STATS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'visit' })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        renderStats(data);
        try { localStorage.setItem(VISITED_KEY, '1'); } catch (_e) { /* ignore */ }
      })
      .catch(function () { /* stats are a nice-to-have, never block the page */ });
  }

  function fetchStats() {
    fetch(STATS_ENDPOINT, { method: 'GET', headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        renderStats(data);
        maybeRecordVisit();
      })
      .catch(function () { /* ignore */ });
  }

  // Exposed so js/app.js can call this the moment someone actually receives
  // a full reading (free or paid) — see recordReadingGiven() there.
  window.guanyinCommunity = window.guanyinCommunity || {};
  window.guanyinCommunity.recordReading = function () {
    fetch(STATS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'reading' })
    })
      .then(function (r) { return r.json(); })
      .then(renderStats)
      .catch(function () { /* ignore */ });
  };

  function timeAgo(iso) {
    var then = new Date(iso).getTime();
    if (!then) return '';
    var diff = Math.max(0, Date.now() - then);
    var day = 86400000;
    if (diff < day) return 'today';
    var days = Math.floor(diff / day);
    if (days < 30) return days + (days === 1 ? ' day ago' : ' days ago');
    var months = Math.floor(days / 30);
    if (months < 12) return months + (months === 1 ? ' month ago' : ' months ago');
    var years = Math.floor(months / 12);
    return years + (years === 1 ? ' year ago' : ' years ago');
  }

  function renderFeedbackItem(item) {
    var card = document.createElement('article');
    card.className = 'feedback-card';

    var head = document.createElement('div');
    head.className = 'feedback-card-head';

    var name = document.createElement('strong');
    name.textContent = item.name || 'A visitor';
    head.appendChild(name);

    if (item.date) {
      var time = document.createElement('span');
      time.className = 'feedback-card-time';
      time.textContent = timeAgo(item.date);
      head.appendChild(time);
    }
    card.appendChild(head);

    var body = document.createElement('p');
    body.textContent = item.message;
    card.appendChild(body);

    return card;
  }

  function renderFeedbackList(data) {
    if (!elements.feedbackList) return;
    elements.feedbackList.innerHTML = '';
    var items = (data && data.items) || [];
    if (!items.length) {
      var empty = document.createElement('p');
      empty.className = 'feedback-empty';
      empty.textContent = 'Be the first to share how your reading felt.';
      elements.feedbackList.appendChild(empty);
      return;
    }
    items.forEach(function (item) {
      elements.feedbackList.appendChild(renderFeedbackItem(item));
    });
  }

  function fetchFeedback() {
    fetch(FEEDBACK_ENDPOINT, { method: 'GET', headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(renderFeedbackList)
      .catch(function () { renderFeedbackList({ items: [] }); });
  }

  function setFormMessage(text, isError) {
    if (!elements.formMessage) return;
    elements.formMessage.textContent = text || '';
    elements.formMessage.classList.toggle('is-error', Boolean(isError));
  }

  function handleSubmit(event) {
    event.preventDefault();
    var message = ((elements.messageInput && elements.messageInput.value) || '').trim();
    var name = ((elements.nameInput && elements.nameInput.value) || '').trim();
    var honeypot = ((elements.honeypot && elements.honeypot.value) || '').trim();

    if (!message) {
      setFormMessage('Please share a few words first.', true);
      return;
    }

    if (elements.submitBtn) elements.submitBtn.disabled = true;
    setFormMessage('Sharing…', false);

    fetch(FEEDBACK_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, message: message, website: honeypot })
    })
      .then(function (r) {
        return r.json().then(function (data) { return { ok: r.ok, data: data }; });
      })
      .then(function (result) {
        if (elements.submitBtn) elements.submitBtn.disabled = false;
        if (result.ok && result.data && result.data.ok) {
          setFormMessage('Thank you — this stays here for everyone to see.', false);
          if (elements.messageInput) elements.messageInput.value = '';
          if (elements.nameInput) elements.nameInput.value = '';
          if (result.data.item && elements.feedbackList) {
            var firstEmpty = elements.feedbackList.querySelector('.feedback-empty');
            if (firstEmpty) firstEmpty.remove();
            elements.feedbackList.insertBefore(
              renderFeedbackItem(result.data.item),
              elements.feedbackList.firstChild
            );
          }
        } else {
          var error = result.data && result.data.error;
          if (error === 'rate_limited') {
            setFormMessage('One moment — please wait a little before sending another.', true);
          } else if (error === 'links_not_allowed') {
            setFormMessage('Please share in your own words rather than a link.', true);
          } else {
            setFormMessage('That did not go through. Please try again in a moment.', true);
          }
        }
      })
      .catch(function () {
        if (elements.submitBtn) elements.submitBtn.disabled = false;
        setFormMessage('That did not go through. Please try again in a moment.', true);
      });
  }

  function init() {
    elements.visitors = byId('stat-visitors');
    elements.readings = byId('stat-readings');
    elements.feedbackList = byId('feedback-list');
    elements.form = byId('feedback-form');
    elements.nameInput = byId('feedback-name');
    elements.messageInput = byId('feedback-message');
    elements.honeypot = byId('feedback-website');
    elements.submitBtn = byId('feedback-submit');
    elements.formMessage = byId('feedback-form-message');

    if (elements.form) elements.form.addEventListener('submit', handleSubmit);

    fetchStats();
    fetchFeedback();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
