const { getDb } = require('./_db');

function readBody(req) {
  return new Promise((resolve) => {
    if (req.body) {
      resolve(typeof req.body === 'string' ? safeParse(req.body) : req.body);
      return;
    }
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => resolve(safeParse(data)));
  });
}

function safeParse(str) {
  try {
    return JSON.parse(str || '{}');
  } catch {
    return {};
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Gunakan method POST.' });
    return;
  }

  const body = await readBody(req);
  const username = body.username || '';
  const password = body.password || '';

  const alasql = getDb();

  // =========================================================
  // SENGAJA RENTAN (untuk belajar sqlmap):
  // Query dibangun dengan string concatenation, BUKAN parameterized
  // query / prepared statement. Jangan pernah lakukan ini di aplikasi
  // nyata!
  // =========================================================
  const query = `SELECT id, username, role, email FROM users WHERE username = '${username}' AND password = '${password}'`;

  try {
    const rows = alasql(query);

    if (rows && rows.length > 0) {
      res.status(200).json({
        success: true,
        message: 'Login berhasil!',
        user: rows[0],
        query_debug: query,
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Username atau password salah.',
        query_debug: query,
      });
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Query gagal dieksekusi (ada error SQL)',
      error: err.message,
      query_debug: query,
    });
  }
};
