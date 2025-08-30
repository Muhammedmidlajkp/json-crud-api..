
const http = require("http");
const fs = require("fs");
const path = require("path");
const {createuser,getusers,updateuser,deleteUser} = require("./controllers/user");



const PORT = 4000;

const server = http.createServer((req, res) => {
  const parts = req.url.split("/");

  console.log(parts);
  console.log("hello")

  
  if (req.method === "GET" && (req.url === "/" )) {

    const filePath = path.join(__dirname, "public", "index.html");
    const html = fs.readFileSync(filePath, "utf8");
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(html);
  }

  


  if (req.method === "GET" && req.url === "/users") {
    return getusers(req, res);
  }

  if (req.method === "POST" && req.url === "/users") {
    return createuser(req, res);
  }

  if (req.method === "PUT" && parts[1] === "users" && parts[2]) {
    return updateuser(req, res, parts[2]);
  }

  if (req.method === "DELETE" && parts[1] === "users" && parts[2]) {
    return deleteUser(req, res, parts[2]);
  }

  res.writeHead(404);
  res.end("Route not found");
});

server.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
