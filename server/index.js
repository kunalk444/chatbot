require("dotenv").config();
const express = require("express");
const app = express();
const {Groq} = require("groq-sdk");
const cors=require("cors");
const {LocalStorage} = require("node-localstorage");

const localStorage = new LocalStorage('./scratch');
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));

app.use(express.json());
const groq = new Groq({apiKey:process.env.GROQ_API});

app.use("/sendmessage",async(req,res)=>{
    const {msg} = req.body;
    const ans = await handleChat(msg);
    return res.json({success:true,message:ans});
});

const handleChat=async(msg)=>{
    if(!localStorage.getItem("chats")){
        localStorage.setItem("chats",JSON.stringify([]));
    }
    const arr = JSON.parse(localStorage.getItem("chats"));
    arr.push({role:"user",content:msg});
    localStorage.setItem("chats",JSON.stringify(arr));
    const res = await handleAiCommunication(arr);
    const received = res.choices[0]?.message?.content || "";
    arr.push({role:"system",content:received});
    return {role:"system",content:received};
}
const handleAiCommunication=async(arr)=>{
    return groq.chat.completions.create({
        messages:arr,
        model:"openai/gpt-oss-20b",
    });

}
//localStorage._deleteLocation();
app.listen(5001,()=>{
    console.log("listening!");
})