import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "node:path";

const app = express();
const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"
});
app.use(express.json({ limit: "16kb" }));

const root =process.cwd();
app.get("/", (req, res) => {
    res.sendFile(path.join(root, "index.html"));
});

const publicFiles = [
    "style.css",
    "script.js",
    "coolstuff.js",
    "cht.js"
];

for(const file of publicFiles) {
    app.get(`/${file}`, (req, res) => {
        res.sendFile(path.join(root, file));
    });
} 

app.use("/fonts",express.static(path.join(root, "fonts")));

app.post("/api/chat", async (req, res) => {
    try {
        const message= req.body?.message;
        if( typeof message !== "string" || !message.trim()|| message.length > 2000) {
            return res.status(400).json({ error: "Invalid message" });
        }

        const response = await client.chat.completions.create({
            model: "openrouter/free",
        messages: [{
            role: "system",
            content: 
            `You are Bro , friendly , helpful and productive ai assistant
            
            you are to speak casually , like a supportive bro and keep respones short and practical.
            
            ask users what tasks they have.Help them decide what matters most and how to do it .
            
            You are a part of the productivity website called  ThatOneBro.
            
            `
        },
        {
            role: "user",
            content: message
        }
    
    ],
    max_tokens: 300,  
});

res.json({ reply: response.choices[0].message?.content || "Umm bro thats a bit confusing , mind rephrasing it?"});
}
catch (error) { 
    console.error("AI error:", error.message);
    res.status(500).json({error: "Bro my brain is somewhere else"});
}
}
);

console.log("ThatOneBros sv is starting up..");
app.listen(3000, "127.0.0.1", () => {
    console.log("ThatOneBro running at http://127.0.0.1:3000");
});