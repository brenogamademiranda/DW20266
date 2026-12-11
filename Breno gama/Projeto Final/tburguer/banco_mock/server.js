const path = require("path");
const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

server.use(middlewares);
server.use(router);

server.listen(PORT, HOST, () => {
  console.log(`T-Gelato JSON Server ativo em http://${HOST}:${PORT}`);
});
