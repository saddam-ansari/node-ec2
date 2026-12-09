const http = require("http");

const users = [
    { id: 1, name: "Saddam Mian", email: "saddam@gmail.com" },
    { id: 2, name: "Muskan Bano", email: "muskan@gmail.com" },
    { id: 2, name: "Jinnu Sekh", email: "jinu@gmail.com" }
];

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "application/json" });

    res.end(JSON.stringify(users));
});

server.listen(4500, () => {
    console.log("Server is running on port 4500");
});