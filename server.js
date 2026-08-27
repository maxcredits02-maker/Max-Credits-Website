const { createServer } = require("http");
const next = require("next");

const hostname = "127.0.0.1";
const port = process.env.PORT || 3000;

const app = next({
  dev: false,
  hostname,
  port,
});

const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      await handle(req, res);
    } catch (err) {
      console.error("Next.js error:", err);
      res.statusCode = 500;
      res.end("Internal Server Error");
    }
  }).listen(port, hostname, () => {
    console.log(`> Next.js ready on port ${port}`);
  });
});
