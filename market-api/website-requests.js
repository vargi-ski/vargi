import { createHash } from 'node:crypto';

function validContact(contact) {
  const digits = contact.replace(/[^0-9]/g, '');
  return /^(?:@|(?:https?:\/\/)?t\.me\/)[a-z][a-z0-9_]{2,31}\/?$/i.test(contact)
    || (/^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15);
}

export function websiteRequestHandler(send) {
  // Coalesce double clicks and retries after a lost response on this replica.
  const deliveries = new Map();
  return async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { contact, project = '', consent } = req.body || {};
    if (typeof contact !== 'string' || contact.length > 100 || !validContact(contact.trim())) {
      return res.status(400).json({ error: 'Укажи номер телефона или Telegram в формате @username.' });
    }
    if (typeof project !== 'string' || project.length > 1500 || consent !== true) {
      return res.status(400).json({ error: 'Проверь описание проекта и согласие на обработку данных.' });
    }
    const key = createHash('sha256').update(JSON.stringify([contact.trim(), project.trim()])).digest('hex');
    let receipt = deliveries.get(key);
    if (!receipt) {
      const message = ['Заявка на разработку сайта для Артема Грязева', 'Контакт: ' + contact.trim()];
      if (project.trim()) message.push('Проект: ' + project.trim());
      receipt = Promise.resolve().then(() => send(message.join('\n\n'))).then(result => {
        if (!Number.isSafeInteger(result?.message_id) || result.message_id <= 0) throw new Error('missing_receipt');
        setTimeout(() => deliveries.delete(key), 15 * 60 * 1000).unref();
      }).catch(error => {
        deliveries.delete(key);
        throw error;
      });
      deliveries.set(key, receipt);
    }
    try {
      await receipt;
      return res.json({ ok: true });
    } catch {
      return res.status(503).json({ error: 'Не удалось подтвердить отправку. Попробуй ещё раз или напиши мне в Telegram.' });
    }
  };
}
