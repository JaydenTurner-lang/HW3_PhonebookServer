// setting up requireds
const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

let phoneBook = new Array();
phoneBook[0] = {name: "Alia", phone: "860-345-7878"};
phoneBook[1] = {name: "Allie", phone: "203-908-3409"};
phoneBook[2] = {name: "Aly", phone: "413-486-5667"};
phoneBook[3] = {name: "Brittany", phone: "413-509-6666"};
phoneBook[4] = {name: "Elizabeth", phone: "860-997-7878"};
phoneBook[5] = {name: "Ellen", phone: "860-340-8000"};
phoneBook[6] = {name: "Eve", phone: "407-340-0087"};
phoneBook[7] = {name: "Evita", phone: "203-340-7001"};
phoneBook[8] = {name: "Linda", phone: "413-300-7878"};
phoneBook[9] = {name: "Liza", phone: "860-400-8781"};


// server call back function
const myserver = http.createServer(function(req,res){
    let urlObj = url.parse(req.url, true);
    let pathname = urlObj.pathname;
    console.log(pathname);

    // special case: if user goes to "/", serve index.html
    if (pathname === "/") {
        sendFile("./public_html/index.html", res);
        return;
    }

    // routing depending on pathname
    switch (pathname) {
        case "/displayall":
            displayall(res);
            break;
        case "/search":
            search(res, urlObj.query);
            break;
        default:
            // serve files from public_html folder
            sendFile("./public_html" + pathname, res);
            break;
    }
});

// start the server
myserver.listen(80, () => {
    console.log("Server running at http://localhost/");
});



// BACKEND FUNCTIONS


function displayall(res) {
    res.writeHead(200, {"Content-Type":"application/json"});
    res.write(JSON.stringify(phoneBook));
    res.end();
}

function search(res, queryObj) {
    if (!queryObj || !queryObj.name) {
        res.writeHead(400, {"Content-Type":"text/plain"});
        res.end("Query missing or incorrect");
        return;
    }

    let nameToFind = queryObj.name.toLowerCase();
    let entry = phoneBook.find(e => e.name.toLowerCase() === nameToFind);

    if (entry) {
        res.writeHead(200, {"Content-Type":"application/json"});
        res.end(JSON.stringify(entry));
    } else {
        res.writeHead(200, {"Content-Type":"text/plain"});
        res.end("Name not in phonebook");
    }
}


// FILE SERVER HELPERS


// determine content type based on file extension
function getContentType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.html': return 'text/html';
        case '.css': return 'text/css';
        case '.js': return 'application/javascript';
        case '.png': return 'image/png';
        case '.jpg':
        case '.jpeg': return 'image/jpeg';
        case '.json': return 'application/json';
        default: return 'text/plain';
    }
}

// read file and send it
function sendFile(filePath, res) {
    fs.readFile(filePath, function(err, data) {
        if (err) {
            res.writeHead(404, {"Content-Type":"text/plain"});
            res.end("File not found");
        } else {
            res.writeHead(200, {"Content-Type": getContentType(filePath)});
            res.end(data);
        }
    });
}









