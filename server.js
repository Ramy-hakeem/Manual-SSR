const { createServer } = require(`http`);
const { parse } = require("url");
const { readFileSync } = require("fs");
const { renderToString } = require("react-dom/server");
const React = require("react");
const home = readFileSync(`${__dirname}/home.html`, "utf-8");
const jsFile = readFileSync(`${__dirname}/client.js`, "utf-8");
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
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-red-50 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-extrabold text-red-600 mb-2">
        🍕 Fast React Pizza Co.
      </h1>
      <p className="text-gray-600 mb-10">
        This page has been rendered with React on the server 🤯
      </p>

      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Menu</h2>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-4xl">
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
    <div className="flex items-center gap-3 mt-3">
      <button
        onClick={() => setCount((c) => c + 1)}
        className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        +1
      </button>
      <span className="font-medium text-gray-800">{count}</span>
    </div>
  );
}

function MenuItem({ pizza }) {
  return (
    <li className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition">
      <h4 className="text-lg font-bold text-gray-700">
        {pizza.name}{" "}
        <span className="text-red-500 font-semibold">(${pizza.price})</span>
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
  } else if ("/client.js") {
    res.writeHead(200, { "content-type": "application/javacript" });

    res.end(jsFile);
  } else {
    res.end("the url can't be found");
  }
});

server.listen(8000, () => {
  console.log("server listening for requests on port 8000");
});
