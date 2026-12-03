
const http = require("http");

const server = http.createServer((req, res) => {

  res.writeHead(200, {
    "Content-Type": "application/json"
  });

  const response = {
    app: "KMM AI",
    status: "success",
    message: "My first backend server is working!"
  };

  res.end(JSON.stringify(response));

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("KMM AI Backend is running!");
});
