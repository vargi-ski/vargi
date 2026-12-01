(() => {
  const toggle = document.getElementById('website-request-toggle');
  const panel = document.getElementById('website-request-panel');
  const form = panel.querySelector('form');
  const status = panel.querySelector('[role="status"]');
  const submit = form.querySelector('button[type="submit"]');
  toggle.href = '#website-request-panel';
  function showPanel(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(!panel.hidden));
    toggle.dataset.goal = panel.hidden ? 'website_request_open' : 'website_request_close';
    toggle.textContent = panel.hidden ? 'Обсудить сайт с Артемом' : 'Свернуть форму';
    if (open) form.elements.contact.focus();
  }
  toggle.addEventListener('click', event => {
    event.preventDefault();
    showPanel(panel.hidden);
  });
  document.getElementById('website-header-link').addEventListener('click', event => {
    event.preventDefault();
    showPanel(true);
    document.getElementById('website').scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    const fields = form.elements;
    status.textContent = 'Отправляем заявку…';
    try {
      const response = await fetch('https://market.xn----7sbbfg4a6clj5k.xn--p1ai/website-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact: fields.contact.value.trim(), project: fields.project.value.trim(), consent: fields.consent.checked }),
        signal: AbortSignal.timeout(18000)
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        status.textContent = result.error || 'Не удалось подтвердить отправку. Попробуй ещё раз или напиши в Telegram.';
        return;
      }
      form.reset();
      status.textContent = 'Спасибо! Заявка у меня. Свяжусь с тобой по указанному контакту. Артем';
      window.vargiTrack?.('website_request_sent');
      window.gtag?.('event', 'website_request_sent');
    } catch {
      status.textContent = 'Не удалось подтвердить отправку. Попробуй ещё раз или напиши мне в Telegram.';
    } finally {
      submit.disabled = false;
    }
  });
})();
