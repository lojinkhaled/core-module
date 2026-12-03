const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = 3000;
const userpath = path.resolve("./add.json");
function getUsers() {
    return new Promise((resolve, reject) => {
        const read = fs.createReadStream(userpath, {
            encoding: "utf-8"
        });
        let users = "";
        read.on("data", (chunk) => {
            users += chunk;
        });
        read.on("end", () => {
            try {
                resolve(JSON.parse(users));
            } catch (err) {
                reject(err);
            }
        });
        read.on("error", (err) => {
            reject(err);
        });
    });
}
const server = http.createServer(async (req, res) => {
    const { method, url } = req;
    if (method === "GET" && url === "/user") {
        const users = await getUsers();
        res.writeHead(200, {
            "content-type": "application/json"
        });
        return res.end(JSON.stringify(users));
    }
    else{
        res.writeHead(404, {
            "content-type": "application/json"
        });
        return res.end(JSON.stringify({
            message: "user not found"
        }));    
    }});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});