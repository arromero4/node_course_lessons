function notFound(req, res, next){
  return res.status(404).json({
    error: `Ruta ${req.method} ${req.originalUrl} no encontrada`
  })
}

module.exports = notFound;