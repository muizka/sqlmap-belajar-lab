const { getDb } = require('./_db');

module.exports = async (req, res) => {
  const id = (req.query && req.query.id !== undefined) ? req.query.id : '1';
  const alasql = getDb();

  const query = `SELECT id, name, category, price FROM products WHERE id = ${id}`;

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
