// Sends a contact form through Web3Forms. Shared by /contact/ and the "Tell me what's going wrong" forms on the ad
// landing pages. The form needs data-access-key, a role="status" element, the botcheck honeypot and an .h-captcha div.

import { trackConversion } from './ads';

export function setUpContactForm(id: string) {
  const form = document.getElementById(id) as HTMLFormElement | null;
  const status = form?.querySelector<HTMLElement>('[role="status"]');
  if (!form || !status) return;

  // Load the captcha only when someone starts using the form. That keeps third-party cookies and scripts off the page
  // until they're needed, which is better for privacy and for page speed.
  let loaded = false;
  const loadCaptcha = () => {
    if (loaded) return;
    loaded = true;
    const s = document.createElement('script');
    s.src = 'https://web3forms.com/client/script.js';
    s.async = true;
    document.body.appendChild(s);
  };
  for (const e of ['focusin', 'pointerdown', 'keydown', 'touchstart']) {
    form.addEventListener(e, loadCaptcha, { once: true, passive: true });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = form.dataset.accessKey;
    if (!key) {
      status.textContent = 'The form isn’t set up yet. Please email me directly instead.';
      return;
    }
    const captcha = form.querySelector<HTMLTextAreaElement>('textarea[name="h-captcha-response"]');
    if (captcha && !captcha.value) {
      status.textContent = 'Please complete the captcha above, then send again.';
      return;
    }
    status.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      data.append('access_key', key);
      data.append('subject', 'New website inquiry: Oakheart Technologies');
      data.append('from_name', 'Oakheart website');
      data.append('page', location.pathname); // which page the message came from
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await res.json();
      if (!result.success) throw new Error('rejected');
      form.reset();
      status.textContent = 'Thanks, message sent. I’ll reply within 1 business day.';
      trackConversion('contactForm');
    } catch {
      status.textContent = 'Something went wrong. Please email me directly instead.';
    }
  });
}
