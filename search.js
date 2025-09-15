export default async function handler(req, res) {
  const token = process.env.SHUTTERSTOCK_TOKEN;
  if (!token) {
    res.status(500).json({ error: "Server missing SHUTTERSTOCK_TOKEN environment variable." });
    return;
  }

  const q = req.query.q || "";
  if (!q) {
    res.status(400).json({ error: "Query parameter 'q' is required." });
    return;
  }

  const url = `https://api.shutterstock.com/v2/images/search?query=${encodeURIComponent(q)}&per_page=24`;

  try {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) {
      const text = await r.text();
      res.status(r.status).json({ error: "Shutterstock error", details: text });
      return;
    }
    const data = await r.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
