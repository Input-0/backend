import express, { json } from "express"
import dotenv from "dotenv"
dotenv.config()
import fileupload from "./src/router/upload.router.js"

const app = express()
let PORT =  process.env.PORT || 3000

app.use(express.json())

app.get("/",(req,res) => {
    res.send("Working")
})
app.use('/api/user/file',fileupload)

app.listen(PORT,() => {
    console.log(`server started at port : ${PORT}`);
    console.log("first");
})