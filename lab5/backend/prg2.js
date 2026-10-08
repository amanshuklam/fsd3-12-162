import express, { application } from "express";
import path from "path";
import { fileURLToPath } from "node:url";
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
}); 
app.get("/ contact", (req,res)=>{

res.sendFile(path)


})



app.listen(3000, () => console.log("server is running on port 3000")); 

