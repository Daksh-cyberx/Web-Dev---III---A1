const fs = require("fs");

// fs.writeFile("./test.txt","Hello Node.js",(err)=>{
//     if(err){
//         console.log("something went wrong");
//     }else{
//         console.log("Creating File...")
//         console.log("File created")
//     }
// });

// fs.readFile("./test.txt", "utf-8", (err, data)=>{
//     if(err){
//         console.log("something went wrong")
//     }else{
//         console.log(data)
//     }
// });

// fs.appendFile("./test.txt", "\nLearning FS Module", (err)=>{
//     if(err){
//         console.log("something went wrong")
//     }else{
//         console.log("File updated")
//     }
// });

fs.unlink("./test.txt", (err)=>{
    if(err){
        console.log("something went wrong")
    }else{
        console.log("File deleted")
    }
});