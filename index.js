const http = require("http");
const fs = require("fs");
const getMessage = require("./message");

// Create a simple server
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("Welcome to the Node.js Beginner Project!\n\n");
    res.write(getMessage());
    res.end();
  } 
  
  else if (req.url === "/file") {
    fs.readFile("data.txt", "utf8", (err, data) => {
      if (err) {
        res.write("Error reading file.");
      } else {
        res.write("File Content:\n\n" + data);
      }
      res.end();
    });
  }

  else {
    res.write("404 - Page Not Found");
    res.end();
  }

});

// Start server
server.listen(3000, () => {
  
  console.log("Server running at http://localhost:3000/");
});
