function notFound(req, res) {
  res.status(404).json({ success: false, message: `Böyle bir adres yok: ${req.method} ${req.originalUrl}` });
}

// Bozuk JSON gönderilirse 400, beklenmeyen hatada 500 döner.
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Gönderilen JSON bozuk' });
  }
  console.error(err);
  res.status(500).json({ success: false, message: 'Sunucuda beklenmeyen bir hata oldu' });
}

module.exports = { notFound, errorHandler };
