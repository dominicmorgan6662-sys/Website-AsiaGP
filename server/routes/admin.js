import express from 'express';
import auth from 'basic-auth';
import { getDb, saveDb } from '../db.js';

const router = express.Router();

function requireAuth(req, res, next) {
  const user = auth(req);
  if (!user || user.name !== process.env.ADMIN_USER || user.pass !== process.env.ADMIN_PASS) {
    res.set('WWW-Authenticate', 'Basic realm="Neware Admin"');
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

router.use(requireAuth);

function rowsToObjects(result) {
  if (!result || result.length === 0) return [];
  const { columns, values } = result[0];
  return values.map(row => {
    const obj = {};
    columns.forEach((col, i) => obj[col] = row[i]);
    return obj;
  });
}

router.get('/contacts', async (req, res) => {
  try {
    const db = await getDb();
    const { status = 'all', search = '', limit = 100, offset = 0 } = req.query;

    let sql = 'SELECT * FROM contacts WHERE 1=1';
    let countSql = 'SELECT COUNT(*) as total FROM contacts WHERE 1=1';
    const params = [];
    const countParams = [];

    if (status !== 'all') {
      sql += ' AND status = ?';
      countSql += ' AND status = ?';
      params.push(status);
      countParams.push(status);
    }
    if (search) {
      sql += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)';
      countSql += ' AND (name LIKE ? OR email LIKE ? OR company LIKE ? OR message LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term, term);
      countParams.push(term, term, term, term);
    }

    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const contacts = rowsToObjects(db.exec(sql, params));
    const countResult = db.exec(countSql, countParams);
    const total = countResult[0]?.values[0][0] || 0;

    res.json({ contacts, total, limit: parseInt(limit), offset: parseInt(offset) });
  } catch (err) {
    console.error('[Admin] Error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

router.get('/contacts/:id', async (req, res) => {
  try {
    const db = await getDb();
    const contacts = rowsToObjects(db.exec('SELECT * FROM contacts WHERE id = ?', [parseInt(req.params.id)]));
    if (contacts.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(contacts[0]);
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.patch('/contacts/:id', async (req, res) => {
  try {
    const db = await getDb();
    const { status, notes } = req.body;
    const updates = [];
    const params = [];

    if (status) { updates.push('status = ?'); params.push(status); }
    if (notes !== undefined) { updates.push('notes = ?'); params.push(notes); }
    updates.push("updated_at = datetime('now')");
    params.push(parseInt(req.params.id));

    db.run(`UPDATE contacts SET ${updates.join(', ')} WHERE id = ?`, params);
    saveDb();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.delete('/contacts/:id', async (req, res) => {
  try {
    const db = await getDb();
    db.run('DELETE FROM contacts WHERE id = ?', [parseInt(req.params.id)]);
    saveDb();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const db = await getDb();
    const total = db.exec('SELECT COUNT(*) FROM contacts')[0]?.values[0][0] || 0;
    const newCount = db.exec("SELECT COUNT(*) FROM contacts WHERE status = 'new'")[0]?.values[0][0] || 0;
    const replied = db.exec("SELECT COUNT(*) FROM contacts WHERE status = 'replied'")[0]?.values[0][0] || 0;
    const closed = db.exec("SELECT COUNT(*) FROM contacts WHERE status = 'closed'")[0]?.values[0][0] || 0;
    const recent = db.exec('SELECT COUNT(*) FROM contacts WHERE created_at > datetime("now", "-7 days")')[0]?.values[0][0] || 0;
    const recentContacts = rowsToObjects(db.exec('SELECT id, name, email, company, status, created_at FROM contacts ORDER BY created_at DESC LIMIT 5'));

    res.json({ total, new: newCount, replied, closed, recentWeek: recent, recentContacts });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.get('/export', async (req, res) => {
  try {
    const db = await getDb();
    const result = db.exec('SELECT * FROM contacts ORDER BY created_at DESC');
    if (!result[0]) return res.type('text/csv').send('No data');

    const header = result[0].columns.join(',');
    const csvRows = result[0].values.map(row =>
      row.map(val => `"${String(val ?? '').replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header, ...csvRows].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="neware-contacts-${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: 'Export error' });
  }
});

export default router;
