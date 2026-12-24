import { settings } from './site.js';

// Web3Forms sends the form to my email inbox.
export async function sendMessage({ name, email, topic, body, website }) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: settings.formKey,
      subject: `Portfolio: ${topic}, from ${name}`,
      name,
      email,
      replyto: email,
      topic,
      message: body,
      botcheck: Boolean(website),
    }),
  }).catch(() => null);

  const answer = await response?.json().catch(() => null);
  if (!answer?.success) throw new Error('The message could not be sent. Please try again, or email me.');
}