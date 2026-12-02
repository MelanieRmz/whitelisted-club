// Vercel serverless function: adds an email to your Beehiiv publication.
// Set these two environment variables in Vercel (Project → Settings → Environment Variables):
//   BEEHIIV_API_KEY          your Beehiiv API key
//   BEEHIIV_PUBLICATION_ID   your publication ID (starts with "pub_")
// The key stays on the server and is never sent to the browser.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const email = String((body && body.email) || '').trim().toLowerCase();
  const source = String((body && body.source) || 'website').slice(0, 40);

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  const apiKey = process.env.BEEHIIV_API_KEY;
  const pubId = process.env.BEEHIIV_PUBLICATION_ID;
  if (!apiKey || !pubId) {
    return res.status(500).json({ error: 'Server not configured' });
  }

  try {
    const r = await fetch(`https://api.beehiiv.com/v2/publications/${encodeURIComponent(pubId)}/subscriptions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'whitelisted.club',
        utm_medium: 'website',
        utm_campaign: source,
        referring_site: 'https://whitelisted.club'
      })
    });

    if (!r.ok) {
      const detail = await r.text();
      console.error('Beehiiv error', r.status, detail.slice(0, 500));
      return res.status(502).json({ error: 'Subscription failed' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Beehiiv request failed', err);
    return res.status(502).json({ error: 'Subscription failed' });
  }
};
