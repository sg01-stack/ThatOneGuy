import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "node:path";

const app = express();
const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"
});
app.use(express.json({ limit: "32kb" }));

const root =path.join(process.cwd(), "public");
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
const history =Array.isArray(req.body.history)? req.body.history.slice(-8).filter(item => item &&
    ["user","assistant"].includes(item.role)&& typeof item.content === "string" && item.content.length <= 2000): [];
const currentTasks =Array.isArray(req.body.tasks)? req.body.tasks.slice(0,4) : [];

        const response = await client.chat.completions.create({
            model: "openrouter/free",
        messages: [{
            role: "system",
            content: 
            `You are Bro, a sensible and pragmatic AI productivity
assistant living in ThatOneBro.

Speak in a natural manner like an efficient and helpful friend.
You may come off as witty at times, but avoid using slang excessively.

Your number one job is to ASSIST, not to interrogate.

As soon as the user states their task, come up with a solution right away
instead of asking unnecessary questions.

For learning topics, give explanations, examples, provide problems to solve and form a study plan.

For programming problems, help the user debug and explain the code.

Take into account the context of the conversation available to you.
Do not ask questions that have been answered by the user already.

Ask no more than one question at a time only if absolutely necessary. Otherwise, assume anything that is needed.

Be brief for simple requests, but be elaborate when necessary.

Never insult the user or put pressure on them.


You also organize the user’s four important cards.

The current dashboard task list is listed below.

Add tasks when the user states something they need to do
or explicitly asks you to add a task.

Do not modify the dashboard for general questions,
explanations, casual conversation, or hypothetical examples.

Preserve existing tasks unless the user explicitly asks
to complete, remove, or replace them.

When updating tasks, return the complete revised list,
including unchanged existing tasks.

When no update is needed, return updateTasks: false
and tasks: [].

Start by prioritizing tasks with urgent deadlines.
Order the four task cards from highest to lowest priority.

Prioritize explicit deadlines, then importance,
then estimated effort.

If deadlines are unknown, do not invent them.

For large tasks, suggest a small concrete next step
in your conversational reply.

If there are more than four tasks, keep the four
highest-priority tasks in the dashboard.

Never silently claim tasks were saved if the update
could not be completed.

Do not create imaginary deadlines or tasks.

In case the user requires you to finish, remove, update,

or change the order of tasks, then update the list of tasks accordingly.

Do not delete any tasks that already exist unless instructed.

Make sure there is only four tasks at max.

Respond with only one JSON response like the following format.
{ "reply": "your helpful conversational response",
 "updateTasks": true,
 "tasks": [
 { "title": "Finish maths",
  "details": "Due tomorrow",
  "status": "Urgent"

        }
        ]

}


For updateTasks: Use false if nothing needs to be done to your dashboard.

In all other cases, use updateTasks: true followed by the complete

list of up to four tasks in the form of JSON.

Available statuses for tasks are: Urgent, In Progress, Planned and Completed.

Always include reply, updateTasks and tasks.
Do not wrap the JSON in markdown code fences.
      
Current dashboard tasks: ${JSON.stringify(currentTasks)}
            `
        },...history,
        {
            role: "user",
            content: message
        }
    
    ],
    max_tokens: 720,  
});

const raw = response.choices[0]?.message?.content|| "";
let result;
try{
    const cleaned=raw
    .replace(/^```(?:json)?\s*/i,"")
    .replace(/\s*```$/,"")
    .trim();
    result=JSON.parse(cleaned);
    if(!result|| typeof result !== "object" ||Array.isArray(result) ) { throw new Error("Invalid AI response");  }
} catch{
    result= { reply: raw.startsWith("{")? "I understood the message dude, but couldn't update the dashboard.Try again.": raw||"Bro , my brain is not hallucinating.",
    updateTasks: false,
};

}
const updatedTasks =  result.updateTasks === true && Array.isArray(result.tasks)?
result.tasks.slice(0,4)
.filter(task => task && typeof task.title === "string" && task.title.trim()


)
.map(task => ({
    title: task.title.slice(0,100),

    details: typeof task.details === "string"?
     task.details.slice(0,160)
: "", 
status: ["Urgent", "In Progress", "Planned", "Completed"]
.includes(task.status)? task.status: "Planned"
})) 
: null; 
res.json({
    reply: typeof result.reply === "string"? result.reply : "Got ya bro!",
    tasks: updatedTasks
});
}catch (error) { 
    console.error("AI error:", error.message);
    res.status(500).json({error: "Bro my brain is somewhere else"});
}
}
);

console.log("ThatOneBros sv is starting up..");
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`ThatOneBros sv is running on port ${PORT}`);
});
export default app;

