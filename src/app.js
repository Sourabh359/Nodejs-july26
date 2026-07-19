// const colors=require("colors")
// import colors from "colors";
// import colors from "colors";
// import Colors from "colors";
// console.log("hello".green);
// console.log("hello Js".bgCyan);
// console.log("hello node".bold);
// console.log("colors".red);



// import os from "node:os";
// console.log(os.cpus().length);

// import os from "os";

// console.log(os.platform());
// console.log(os.hostname());
// console.log(os.userInfo());
// console.log("Uptime:",os.uptime());
// console.log("Total Ram:",os.totalmem()/1024/1024/1024);
// console.log("Free Ram",os.freemem()/1024/1024/1024);

// console.log(os.cpus());
// console.log(os.type());
// console.log("version :",os.release());
// console.log(os.homedir());
// console.log(os.tmpdir());


// import fs from "fs";

// fs.writeFile("text.txt","Hello Sourabh i am nodejs",(err)=>{
//     if(err){
//         console.log(error);
//         return;
//     }
//     console.log("File Created");
// });

// fs.writeFile("text.txt","Welcome to the node.js file",(err)=>{
//     console.log("file recreated");
    
// })

// fs.unlink("src/demo.txt",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("File Delete Successfully");
//     }
// })

// fs.readFile("./src/text.txt","utf-8",(err,data)=>{
//     if(err){
//         console.log(err);
        
//     }
//     else{
//         console.log(data);
//     }
    
// })

// fs.stat("src/text.txt",(err,stats)=>{
// if(err){
//     console.log(err);
// }
// else{
//     console.log(stats.isFile());
//     console.log(stats.isDirectory());
//     console.log(stats.size);
    
// }
// })


// fs.appendFile("text.txt","\nThis is nodejs file",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("file append");
    
// })

// import path from "node:path"

// fs.ReadStream("./src/text.txt").on("open",()=>{
//     console.log("File Open");
    
// });

// console.log("done");

// import path from "path";

// const result=path.join("Users","Sourabh","profile.css")

// console.log(result);

// const result2=path.resolve("text.txt");

// console.log(result2);

// console.log(path.basename(result,".css"));

// console.log(path.dirname(""))

// console.log(path.extname(result));

// const final={
//   root: 'C:\\',
//   dir: 'C:\\Users\\DELL\\Desktop\\Nodejs july26',
//   base: 'text.txt',
//   ext: '.txt',
//   name: 'text'
// }


// console.log(path.format(final));

// console.log(path.isAbsolute(result));

// console.log(path.normalize("/users//devil/photo.jpg"));

// console.log(_dirname);


const path=require("path")

console.log(__filename);

console.log(__dirname);





