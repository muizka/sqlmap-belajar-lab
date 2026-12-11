const { getDb } = require('./_db');

module.exports = async (req, res) => {
  const keyword =
    (req.query && req.query.keyword !== undefined ? req.query.keyword : '') || '';

  const alasql = getDb();

  // =========================================================
  // SENGAJA RENTAN (untuk belajar sqlmap, mode GET parameter):
  // Contoh target sqlmap: /api/search?keyword=test
  // =========================================================
  const query = `SELECT id, name, category, price FROM products WHERE name LIKE '%${keyword}%'`;

  try {
    const rows = alasql(query);
    res.status(200).json({
      success: true,
      query_debug: query,
      count: rows.length,
      results: rows,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Query gagal dieksekusi (ada error SQL)',
      error: err.message,
      query_debug: query,
    });
  }
};
