// Import built-in modules
const http = require("http");
const fs = require("fs");

// Import custom module
const getMessage = require("./message");

// Create a simple HTTP server
const server = http.createServer((req, res) => {

  // Homepage route
  if (req.url === "/") {
    res.write("Welcome to the Node.js Beginner Project!\n\n");
    res.write(getMessage());
    return res.end();
  } 

  // File reading route
  else if (req.url === "/file") {
    fs.readFile("data.txt", "utf8", (err, data) => {
      if (err) {
        res.write("Error reading file.");
      } else {
        res.write("File Content:\n\n" + data);
      }
      return res.end();
    });
  }

  // Default route (404)
  else {
    res.write("404 - Page Not Found");
    return res.end();
  }
});

// Start the server
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
