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


// const path=require("path")

// console.log(__filename);

// console.log(__dirname);


// import Eventemmiter from "events"


// import {EventEmitter} from "node:events";
// import { error } from "node:console";

// const emmiter= new EventEmitter();


// emmiter.once("open",()=>{
//     console.log("file open 3");  
// })

// emmiter.on("open",()=>{
//     console.log("file open 2");  
// })

// function greet(){

//     console.log("Hello");

// }

// emmiter.on("open",greet)
// emmiter.on("open",greet)

// emmiter.off("open",greet)

// emmiter.emit("open","sourabh",23);
// emmiter.emit("open","sourabh",23);
// emmiter.emit("open");

// console.log(emmiter.listenerCount("open"));

// fs.ReadStream("src/text.txt").on("open",()=>{
//     console.log("File Open");  
// })

// fs.ReadStream("src/text.txt").on("close",()=>{
//     console.log("File Close")
// })

// emmiter.emit("error",new Error("custom error"));

// import os from "os"
// import http from "node:http";


// const server=http.createServer((req,res)=>{
//     // console.log(req.url());
//     // res.setHeader("content-type","text/html")
//     res.writeHead(404,"page not also found",{"content-type":"text/html"})
//     res.write("<h1>Hello NodeJS</h1>");
//     // res.write(os.cpus().length)
//     // res.write(`${new Date().toLocaleString()}`)
//     res.write(`${os.cpus().length}`)
//     // res.write("Thread:",os.cpus().length())
//     // res.write(os.cpus().length)    
//     res.end();
// });

// server.listen(port,ip,()=>{
//     console.log(`server runs on http://${ip}:${port}/`);
    
// })

// console.log(server);


console.log("start");



import express from "express";
import dotenv from "dotenv/config"
import router from "./routes/admin.js";
import router1 from "./routes/user.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import session from "express-session";
import http from "node:http";
import multer from "multer";
import nodemailer from "nodemailer";
import { Server, Socket } from "socket.io";
import path from "node:path";
import ejs from "ejs";
import { title } from "node:process";
import { version } from "node:os";


// import FormData from "./formData.js";

const app=express();
const admin=router
const user=router1

const port=process.env.PORT || 8080

const users = [
    { name: "Sourabh", age: 22 },
    { name: "Rahul", age: 24 },
    { name: "Aman", age: 21 },
    { name: "Amit", age: 26 }
];


// app.use((req,res,next)=>{
//     console.log("Middleware Run");
//     next();
// })

app.set("view engine","ejs");
app.set("views",path.resolve("src/public"));


app.use("/admin",admin)
app.use("/user",user)
// app.use("/login",login)
app.use(express.static("src/public"))
app.use(express.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use(cookieParser("mySecretKey"));
app.use(session({secret:"my-secret-key",resave:false,saveUninitialized:false}))



// app.post(formData,(req,res)=>{
//     console.log(req.body);
//     res.json(req.body)
// })

// app.get("/login",(req,res)=>{
//     res.cookie("username","Sourabh",{signed:true})
//     res.send("cookie created")
    
// })

// app.get("/login",(req,res)=>{
//     res.clearCookie("username");
//     res.send("Clear Cookie")
// })

const server=http.createServer(app);
const io=new Server(server);

app.get("/",(req,res)=>{
    // res.sendFile('src/public/indexedDB.html')

    res.status(200).render("index",{title:"Hello EJS", users  , name:"Rahul" , version:"6.0.1" , date:new Date().toLocaleString() , team:{name:"Sourabh" , age:16}});

})

app.get("/about",(req,res)=>{
    res.status(200);
    res.render("about",{users})
})

io.on("connection",(socket)=>{
console.log("a user connected");
socket.on("disconnect",()=>{
    console.log("user disconnected");  
})
})

io.on('connection', (socket) => {
    socket.on('chat message', (msg) => {
        io.emit('chat message', msg);
    });
});

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:"amit50@gmail.com",
        pass:"12345r@fgSf"
    }
})

transporter.sendMail({
    sender:"amit50@gmail.com",
    to:"maliksourabh503@gmail.com",
    subject:"hello",
    text:"this is a msg from sourabh"
})
.then(()=>{
    console.log("email send successfully");
})
.catch((err)=>{
    console.log(err);
    
})


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"src/public/upload")
    },
    filename:function(req,file,cb){
        cb(null,file.originalname)
    }
})

const upload=multer({storage:storage})

app.post("/upload",upload.array("file",4),(req,res)=>{
    console.log(req.files);
    console.log(req.body);
    
    res.status(200).send("uploaded file")
})


app.get("/login",(req,res)=>{
    req.session.user={
        ID:101,
        Name:"Sourabh"
    }
    res.send("user login successfully")
})

app.get("/profile",(req,res)=>{
    console.log(req.sessionID);
    res.json(req.session.user);
})

// app.get("/",(req,res)=>{
//     res.send("SessionID:",req.sessionID);
    
// })
app.get("/logout",(req,res)=>{
    req.session.destroy((err)=>{
        if(err){return res.status(500).send("logout failed");
        }
        res.send("logout successfull")
    })
})


app.get("/get",(req,res)=>{
    console.log(req.signedCookies.username);
    res.send("Home Page")
})
app.get("/",(req,res)=>{
    res.end("<h1>This is Express Home Page</h1>");
})

app.post("/search",(req,res)=>{
    console.log("Post Data");
    res.json({parameters:req.query})
})
app.get("/search",(req,res)=>{
    console.log("Post Data");
    res.json({parameters:req.query})
})

app.get("/get",(req,res)=>{
    res.send(req.url)
})

app.get("/products/:id/:name",(req,res)=>{
    res.send(req.params)
})


app.listen(port,()=>{
    console.log(`http://127.0.0.1:${port}`);
    
})
console.log("end");

// app.use("/admin",router)