// first import the hhtp module..
const http = require("http");

const server = http.createServer((req, res) => {
    if(req.url == "/"){
        res.end("Welcome");
    }
    else if(req.url == "/about"){
        res.end("About page");
    }
    else if(req.url == "/contact"){
        res.end("Contact page");
    }
    else{
        res.end("404 Error Message")
    }
});

server.listen(3000, () => {
    console.log("Server started....");
});