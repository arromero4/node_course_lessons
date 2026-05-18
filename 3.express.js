
const express = require('express');
const app = express();
const ditto = require('./pokemon/ditto.json');


app.disable('x-powered-by');

app.use((req, res, next) => {
  console.log('Mi primer middleware');
  if (req.method !== 'POST') {
    return next()
  }
  if (req.headers['content-type'] !== 'application/json') {
    return next()
  }

  let body = '';
  //escuchar evento data
  req.on('data', chunk => {
    body += chunk.toString();
  })

  req.on('end', () => {
    const data = JSON.parse(body);
    data.timestamp = Date.now();
    // mutar la request y meter la informacion en el req.body
    req.body = data
    next();
  })

})

const PORT = process.env.PORT ?? 1234;

app.get('/pokemon/ditto', (req, res) => {
  res.json(ditto);
})

app.post('/pokemon', (req, res) => {
  res.status(201).json(req.body);
})


app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
})

app.listen(PORT, () => {
  console.log(`Server is listening on port http://localhost:${PORT}`);
})