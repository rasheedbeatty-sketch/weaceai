// Minimal static server for the WEACE AI landing page.
// Serves index.html for every request. Works on Railway out of the box,
// it listens on the port Railway gives it.
var http = require("http");
var fs = require("fs");
var path = require("path");

var port = process.env.PORT || 3000;
var html = fs.readFileSync(path.join(__dirname, "index.html"));

http.createServer(function(req, res){
  res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
  res.end(html);
}).listen(port, function(){
  console.log("WEACE AI landing page is up on port " + port);
});
