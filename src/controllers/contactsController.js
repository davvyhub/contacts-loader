import ncb from '../services/nocodeBackend.js';

export async function bulkInsert(req, res) {
  const contacts = req.body.contacts;
  if (!Array.isArray(contacts)) {
    return res.status(400).json({ error: 'contacts array is required' });
  }

  try {
    await Promise.all(contacts.map(c => ncb.insertContact(c)));
    res.json({ inserted: contacts.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to insert contacts' });
  }
}
