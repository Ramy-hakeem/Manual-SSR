const { createServer } = require(`http`);
const { parse } = require("url");
const { readFileSync } = require("fs");
const home = readFileSync(`${__dirname}/home.html`, "utf-8");
const about = readFileSync(`${__dirname}/about.html`, "utf-8");
const contact = readFileSync(`${__dirname}/contact.html`, "utf-8");
const server = createServer((req, res) => {
  const pathname = parse(req.url, true).pathname;
  if (pathname === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(home);
  } else if (pathname === "/about") {
    res.writeHead(200, { "content-type": "text/html" });

    res.end(about);
  } else if (pathname === "/contact") {
    res.writeHead(200, { "content-type": "text/html" });

    res.end(contact);
  } else {
    res.end("the url can't be found");
  }
});

server.listen(8000, () => {
  console.log("server listening for requests on port 8000");
});
