console.log("=====1======");
const path = require("node:path");
function FileName() {
    console.log({
      file:  __filename
    , Dir:__dirname});
}
FileName();

console.log("======2=====");
function getFileName(filepath) {
    return path.basename(filepath);
}
console.log(getFileName("/home/user/dir/file.txt")); 

console.log("======3=====");

function buildpath() {
    console.log(path.format({
        dir: "/home/user/dir",
        base: "file.txt"
    }));
}

buildpath();
console.log("=====4======");
function getFileExt(filepath) {
    return path.extname(filepath);
}
console.log(getFileExt("/home/user/dir/file.txt"));
console.log("=====5======");
function getFileInfo(filePath) {
    const { name, ext } = path.parse(filePath);

    return {
        Name: name,
        Ext: ext
    };
}

console.log(getFileInfo("/home/app/main.js"));
console.log("=====6======");
function checkPath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(checkPath("/home/user/file.txt"));
console.log("=====7======");
function joinPath(...pathjoin) {
    return path.join(...pathjoin)
}
console.log(joinPath( "src", "components", "App.js" ));
console.log("=====8======");
function resolvePath(pathresolve) {
    return path.resolve(pathresolve);
}
console.log(resolvePath("App.js"));
console.log("=====9======");
function joinpath(path1, path2) {
    return path.join(path1, path2);
}       
console.log(joinpath( "/folder1", "folder2/file.txt "));
console.log("=====10======");
// const fs10 = require("fs");
// const filePath = "text.txtt";
// function deleteFile(filePath) {
//     fs10.unlink(filePath, (err) => {
//         if (err) {
//             console.error("Error deleting file:", err);
//         } else {
//             console.log("File deleted successfully.");
//         }
//     });
// }
// deleteFile(filePath);
console.log("=====11======");

// const fs11 = require("fs");
// function createFolder() {
//     fs11.mkdirSync("myFolder");
//     console.log("Success");
// }

// createFolder();
console.log("=====12======");
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");
console.log("=====13======");

// const EventEmitter = require("node:events");

const emit = new EventEmitter();

emitter.on("login", (username) => {
    console.log("User logged in:", username);
});

emitter.emit("login", "Ahmed");

console.log("=====14======");
// const fs14 = require("fs");
// const read=fs14.readFileSync("note.txt", "utf-8");
// console.log(read);
console.log("=====15======");
const fs15 = require("fs");
const write =fs15.writeFileSync("note.txt", "Hello, this is a sample text.");
console.log("File written successfully.");
console.log("=====16======");
const fs16 = require("fs");
const result1=fs16.existsSync("note.txt");
console.log(result1);

console.log("=====17======");
const os = require("os");
function getSystemInfo() {
    return {
        platform: os.platform(),
        architecture: os.arch()
    };
}
console.log(getSystemInfo());
console.log("=====18======");
// const fs18 = require("fs");
// const readable=fs18.createReadStream("note.txt", {
//     encoding: "utf-8",
//     highWaterMark: 5
// });
// readable.on("data", (chunk) => {
//     console.log("Received chunk:", chunk);
// });
console.log("=====19======");
const fs19 = require("fs");
const readable19 = fs19.createReadStream("note.txt");
const writable19 = fs19.createWriteStream("copy.txt");
readable19.pipe(writable19);
console.log(" File copied using streams ");
console.log("=====20======");
const fs20 = require("fs");
const zlib = require("zlib");
fs20.createReadStream("title.txt")
    .pipe(zlib.createGzip())
    .pipe(fs20.createWriteStream("title.txt.gz"))
    console.log("File compressed successfully.");