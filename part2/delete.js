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
const server = http.createServer(async (req, res) => {
    const { method, url } = req;
   if(method === "DELETE" && url.startsWith("/user/")) {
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
            message: "user id not found"
        }));
    }users.splice(userIndex, 1);
    await addUser(JSON.stringify(users, null, 2));
    res.writeHead(200, {
        "content-type": "application/json"
    });
    return res.end(JSON.stringify({
        message: "user deleted successfully"
    }));
   }
});
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});