const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const randomUUID = crypto.randomUUID;
const file = path.join(__dirname, "../data/users.json");

function readuser() {
  const data = fs.readFileSync(file, "utf-8");
  return JSON.parse(data);
}


function writeuser(data) {
  fs.writeFileSync(file, JSON.stringify(data));
}


function createuser(req, res) {
  let body = "";

  req.on("data", (chunk) => (body += chunk));

  req.on("end", () => {
    try {
      const users = readuser();
      const extdata = JSON.parse(body);

      const newuser = {
        id: randomUUID(),
        name: extdata.name,
        email: extdata.email,
        age: extdata.age,
      };

      users.push(newuser);
      writeuser(users);

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newuser));
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  });
}


function getusers(req, res) {
  const users = readuser();
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(users));
}


function updateuser(req, res, id) {
  let body = "";

  req.on("data", (chunk) => (body += chunk));

  req.on("end", () => {
    try {
      const users = readuser();
      const index = users.findIndex((u) => u.id === id);

      if (index === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "User not found" }));
      }

      const extdata = JSON.parse(body);
      users[index] = { ...users[index], ...extdata };

      writeuser(users);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(users[index]));
    } catch (err) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  });
}


function deleteUser(req, res, id) {
  const users = readuser();
  const newUsers = users.filter((u) => u.id !== id);

  if (newUsers.length === users.length) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "User not found" }));
  }

  writeuser(newUsers);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "User deleted" }));
}


module.exports = {createuser,getusers,updateuser,deleteUser,};
