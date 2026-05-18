const http = require('node:http');
const fs = require('node:fs');

const desiredPort = process.env.PORT || 1234;

const processRequest = (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  if(req.url === '/') {
    res.statusCode = 200;
    res.end('Hello World of NodeJS!');
  }else if(req.url === '/max.png') {
    
    fs.readFile('./max.png', (err, data) => {
      if(err) {
        res.statusCode = 500;
        res.end('<h1>Internal Server Error</h1>')
      }else{
        res.statusCode = 200;
        res.setHeader('Content-Type', 'image/png');
        res.end(data);
      }
    })
  
  }
  else if(req.url === '/contacto') {
    res.statusCode = 200;
    res.end('<h1>Contacto</h1>')
  }else {
    res.statusCode = 404;
    
    res.end('Not Found');

  }
}

const server = http.createServer(processRequest)

server.listen(desiredPort, () => {
  console.log(`Server is listening on port http://localhost:${desiredPort}`);
})