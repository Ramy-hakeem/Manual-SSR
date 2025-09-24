const { createServer } = require(`http`);
const { parse } = require("url");
const { readFileSync } = require("fs");
const home = readFileSync(`${__dirname}/home.html`, "utf-8");
const about = readFileSync(`${__dirname}/about.html`, "utf-8");
const contact = readFileSync(`${__dirname}/contact.html`, "utf-8");
const { renderToString } = require("react-dom/server");
const React = require("react");
const pizzas = [
  {
    name: "Focaccia",
    price: 6,
  },
  {
    name: "Pizza Margherita",
    price: 10,
  },
  {
    name: "Pizza Spinaci",
    price: 12,
  },
  {
    name: "Pizza Funghi",
    price: 12,
  },
  {
    name: "Pizza Prosciutto",
    price: 15,
  },
];

function Home() {
  return (
    <div>
      <h1>🍕 Fast React Pizza Co.</h1>
      <p>This page has been rendered with React on the server 🤯</p>

      <h2>Menu</h2>
      <ul>
        {pizzas.map((pizza) => (
          <MenuItem pizza={pizza} key={pizza.name} />
        ))}
      </ul>
    </div>
  );
}

function Counter() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <span>{count}</span>
    </div>
  );
}

function MenuItem({ pizza }) {
  return (
    <li>
      <h4>
        {pizza.name} (${pizza.price})
      </h4>
      <Counter />
    </li>
  );
}

const server = createServer((req, res) => {
  const pathname = parse(req.url, true).pathname;
  if (pathname === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    const renderedHtml = renderToString(<Home />);
    const html = home.replace("%%%CONTENT%%%", renderedHtml);
    res.end(html);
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
