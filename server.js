const http = require("http");
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    platform: "KoshCloud (097CL)",
    runtime: "Node.js",
    path: req.url,
    time: new Date().toISOString()
  }));
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
