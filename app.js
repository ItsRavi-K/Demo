const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const query = parsedUrl.query;

  const a = parseFloat(query.a);
  const b = parseFloat(query.b);

  let result;

  if (path === "/add") {
    result = a + b;
  } else if (path === "/sub") {
    result = a - b;
  } else if (path === "/mul") {
    result = a * b;
  } else if (path === "/div") {
    result = a / b;
  } else {
    res.end("Use /add, /sub, /mul, /div with ?a=number&b=number");
    return;
  }

  res.end(`Result: ${result}`);
});

server.listen(3000, () => {
  console.log("Calculator running on port 3000");
});
