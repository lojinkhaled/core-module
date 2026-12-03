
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
            resolve("user updated successfully");
        });
        write.on("error", (err) => {
            reject(err);
        });
        write.end(user);
    });
}
const server = http.createServer((req, res) => {
    const { method, url } = req;
    if (method === "PATCH" && url.startsWith("/user/")) {
        let data = "";
        req.on("data", (chunk) => {
            data += chunk;
        });
        req.on("end", async () => {
            try {
                data = JSON.parse(data);
                const id = Number(url.split("/")[2]);
                const users = await getUsers();
                const userIndex = users.findIndex(
                    (user) => user.id === id
                );
                if (userIndex === -1) {
                    res.writeHead(404, {
                        "content-type": "application/json"
                    });
                return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }
                Object.assign(users[userIndex], data);
                await addUser(JSON.stringify(users, null, 2));
               res.writeHead(200, {
                    "content-type": "application/json"
                });
                res.end(JSON.stringify({
                    message: "User updated successfully."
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