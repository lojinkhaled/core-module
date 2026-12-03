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
function addUser(user) {
    return new Promise((resolve, reject) => {
        const write = fs.createWriteStream(userpath, {
            encoding: "utf-8"
        });
        write.on("finish", () => {
            resolve("user added successfully");
        });
        write.on("error", (err) => {
            reject(err);
        });
        write.end(user);
    });
}
const server = http.createServer((req, res) => {
    const { method, url } = req;
    if (method === "POST" && url === "/user") {
        let data = "";
        req.on("data", (chunk) => {
            data += chunk;
        });
        req.on("end", async () => {
            try {
                data = JSON.parse(data);
                const { username, password, email } = data;
                const users = await getUsers();
                const isExist = users.find(
                    (user) => user.email === email
                );
                if (isExist) {
                    res.writeHead(400, {
                        "content-type": "application/json"
                    });
                    return res.end(JSON.stringify({
                        message: "this email already exists"
                    }));
                }
                users.push({
                    username, password, email });
                await addUser(JSON.stringify(users, null, 2));
                res.writeHead(201, {
                    "content-type": "application/json"
                });
                res.end(JSON.stringify({
                    message: "user added successfully"
                }));
            } catch (err) {
                res.writeHead(500, {
                    "content-type": "application/json"
                });
                res.end(JSON.stringify({
                    message: "Server error"
                }));
            }
        });
    }
});
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});