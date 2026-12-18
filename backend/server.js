const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const cheerio = require('cheerio');
const { z } = require('zod');
require('dotenv').config();

const { pool, initDB } = require('./src/db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());

// SSRF Protection: block localhost and private IP ranges
function isSafeUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host.startsWith('192.168.') ||
      host.startsWith('10.') ||
      host.startsWith('172.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

// Fetch page title, description, preview image & HTTP status
async function inspectUrl(url) {
  if (!isSafeUrl(url)) {
    return { status: 'BROKEN', httpStatus: 400, title: null, description: null, previewImage: null };
  }
  try {
    const res = await axios.get(url, {
      timeout: 5000,
      maxRedirects: 5,
      headers: { 'User-Agent': 'LinkScopeBot/1.0' }
    });
    const $ = cheerio.load(res.data || '');
    const title = $('meta[property="og:title"]').attr('content') || $('title').text().trim() || null;
    const description =
      $('meta[property="og:description"]').attr('content') ||
      $('meta[name="description"]').attr('content') ||
      null;
    const previewImage = $('meta[property="og:image"]').attr('content') || null;

    return {
      status: res.status >= 200 && res.status < 400 ? 'ACTIVE' : 'BROKEN',
      httpStatus: res.status,
      title,
      description,
      previewImage
    };
  } catch (err) {
    return {
      status: 'BROKEN',
      httpStatus: err.response?.status || 500,
      title: null,
      description: null,
      previewImage: null
    };
  }
}

// Auth middleware
function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const token = header.split(' ')[1];
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'LinkScope API' });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  const schema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input data' });

  const { name, email, password } = parsed.data;
  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, role, created_at',
      [name, email.toLowerCase(), passwordHash]
    );
    const user = rows[0];
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(1)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid credentials format' });

  const { email, password } = parsed.data;
  try {
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, created_at: user.created_at }
    });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

// Profile
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
    [req.user.id]
  );
  res.json({ user: rows[0] });
});

// Collections
app.get('/api/collections', authMiddleware, async (req, res) => {
  const { rows } = await pool.query(
    'SELECT * FROM collections WHERE user_id = $1 ORDER BY created_at DESC',
    [req.user.id]
  );
  res.json({ collections: rows });
});

app.post('/api/collections', authMiddleware, async (req, res) => {
  const schema = z.object({ name: z.string().min(1).max(60), color: z.string().optional() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Collection name is required' });

  const { rows } = await pool.query(
    'INSERT INTO collections (name, color, user_id) VALUES ($1, $2, $3) RETURNING *',
    [parsed.data.name, parsed.data.color || '#ef4444', req.user.id]
  );
  res.status(201).json({ collection: rows[0] });
});

// Links: List with search, filter, sort
app.get('/api/links', authMiddleware, async (req, res) => {
  const { q = '', status = '', collectionId = '', sort = 'newest' } = req.query;
  let query = `
    SELECT l.*, COUNT(c.id)::int AS clicks_count
    FROM links l
    LEFT JOIN clicks c ON c.link_id = l.id
    WHERE l.user_id = $1
  `;
  const params = [req.user.id];

  if (q) {
    params.push(`%${q}%`);
    query += ` AND (l.title ILIKE $${params.length} OR l.original_url ILIKE $${params.length} OR l.notes ILIKE $${params.length})`;
  }
  if (status && status !== 'ALL') {
    params.push(status);
    query += ` AND l.status = $${params.length}`;
  }
  if (collectionId) {
    params.push(Number(collectionId));
    query += ` AND l.collection_id = $${params.length}`;
  }

  query += ' GROUP BY l.id ';
  if (sort === 'clicks') query += 'ORDER BY clicks_count DESC';
  else if (sort === 'oldest') query += 'ORDER BY l.created_at ASC';
  else query += 'ORDER BY l.created_at DESC';

  const { rows } = await pool.query(query, params);
  res.json({ links: rows });
});

// Links: Create + inspect metadata & health
app.post('/api/links', authMiddleware, async (req, res) => {
  const schema = z.object({
    originalUrl: z.string().url(),
    collectionId: z.number().int().positive().nullable().optional(),
    tags: z.array(z.string()).optional(),
    notes: z.string().max(500).nullable().optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Valid URL is required' });

  const { originalUrl, collectionId = null, tags = [], notes = null } = parsed.data;
  const shortCode = Math.random().toString(36).substring(2, 8);
  const info = await inspectUrl(originalUrl);

  const { rows } = await pool.query(
    `INSERT INTO links
      (original_url, short_code, title, description, preview_image, tags, notes, status, http_status, last_checked, user_id, collection_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), $10, $11)
     RETURNING *`,
    [
      originalUrl,
      shortCode,
      info.title,
      info.description,
      info.previewImage,
      tags,
      notes,
      info.status,
      info.httpStatus,
      req.user.id,
      collectionId
    ]
  );
  res.status(201).json({ link: rows[0] });
});

// Re-check single link health
app.post('/api/links/:id/check', authMiddleware, async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM links WHERE id = $1 AND user_id = $2', [
    Number(req.params.id),
    req.user.id
  ]);
  if (!rows[0]) return res.status(404).json({ error: 'Link not found' });

  const info = await inspectUrl(rows[0].original_url);
  const updated = await pool.query(
    `UPDATE links
     SET status = $1, http_status = $2, title = COALESCE($3, title), description = COALESCE($4, description),
         preview_image = COALESCE($5, preview_image), last_checked = NOW()
     WHERE id = $6 RETURNING *`,
    [info.status, info.httpStatus, info.title, info.description, info.previewImage, rows[0].id]
  );
  res.json({ link: updated.rows[0] });
});

// Update link
app.patch('/api/links/:id', authMiddleware, async (req, res) => {
  const { notes, tags, isFavorite, collectionId } = req.body;
  const { rows } = await pool.query(
    `UPDATE links
     SET notes = COALESCE($1, notes),
         tags = COALESCE($2, tags),
         is_favorite = COALESCE($3, is_favorite),
         collection_id = COALESCE($4, collection_id)
     WHERE id = $5 AND user_id = $6 RETURNING *`,
    [notes, tags, isFavorite, collectionId, Number(req.params.id), req.user.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Link not found' });
  res.json({ link: rows[0] });
});

// Delete link
app.delete('/api/links/:id', authMiddleware, async (req, res) => {
  const result = await pool.query('DELETE FROM links WHERE id = $1 AND user_id = $2 RETURNING id', [
    Number(req.params.id),
    req.user.id
  ]);
  if (!result.rows[0]) return res.status(404).json({ error: 'Link not found' });
  res.json({ deleted: true, id: result.rows[0].id });
});

// Report a link
app.post('/api/links/:id/report', authMiddleware, async (req, res) => {
  const reason = (req.body.reason || '').trim();
  if (!reason) return res.status(400).json({ error: 'Reason is required' });

  const { rows } = await pool.query(
    'INSERT INTO reports (reason, link_id, user_id) VALUES ($1, $2, $3) RETURNING *',
    [reason, Number(req.params.id), req.user.id]
  );
  res.status(201).json({ report: rows[0] });
});

// Analytics summary
app.get('/api/analytics', authMiddleware, async (req, res) => {
  const totalLinksRes = await pool.query('SELECT COUNT(*)::int AS count FROM links WHERE user_id = $1', [
    req.user.id
  ]);
  const totalClicksRes = await pool.query(
    `SELECT COUNT(c.id)::int AS count
     FROM clicks c JOIN links l ON l.id = c.link_id
     WHERE l.user_id = $1`,
    [req.user.id]
  );
  const topLinksRes = await pool.query(
    `SELECT l.id, l.title, l.original_url, l.short_code, l.status, COUNT(c.id)::int AS clicks
     FROM links l LEFT JOIN clicks c ON c.link_id = l.id
     WHERE l.user_id = $1
     GROUP BY l.id ORDER BY clicks DESC LIMIT 5`,
    [req.user.id]
  );
  const dailyClicksRes = await pool.query(
    `SELECT DATE(c.clicked_at) AS date, COUNT(c.id)::int AS clicks
     FROM clicks c JOIN links l ON l.id = c.link_id
     WHERE l.user_id = $1 AND c.clicked_at >= NOW() - INTERVAL '14 days'
     GROUP BY DATE(c.clicked_at) ORDER BY date ASC`,
    [req.user.id]
  );

  res.json({
    totalLinks: totalLinksRes.rows[0].count,
    totalClicks: totalClicksRes.rows[0].count,
    topLinks: topLinksRes.rows,
    dailyClicks: dailyClicksRes.rows
  });
});

// Admin endpoints
app.get('/api/admin/overview', authMiddleware, adminOnly, async (req, res) => {
  const users = await pool.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
  const links = await pool.query(
    `SELECT l.*, u.email AS owner_email, COUNT(c.id)::int AS clicks_count
     FROM links l JOIN users u ON u.id = l.user_id
     LEFT JOIN clicks c ON c.link_id = l.id
     GROUP BY l.id, u.email ORDER BY l.created_at DESC`
  );
  const reports = await pool.query(
    `SELECT r.*, l.original_url, l.short_code, u.email AS reporter_email
     FROM reports r
     JOIN links l ON l.id = r.link_id
     JOIN users u ON u.id = r.user_id
     ORDER BY r.created_at DESC`
  );
  res.json({ users: users.rows, links: links.rows, reports: reports.rows });
});

// Short URL redirect & click tracking
app.get('/r/:shortCode', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM links WHERE short_code = $1', [req.params.shortCode]);
  const link = rows[0];
  if (!link) return res.status(404).send('Short link not found');

  await pool.query('INSERT INTO clicks (link_id, referrer, user_agent) VALUES ($1, $2, $3)', [
    link.id,
    req.get('referer') || null,
    req.get('user-agent') || null
  ]);

  if (!isSafeUrl(link.original_url)) {
    return res.status(400).send('Unsafe destination URL');
  }
  return res.redirect(link.original_url);
});

initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`LinkScope API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB init failed:', err);
    process.exit(1);
  });