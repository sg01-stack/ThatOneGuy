 # **ThatOneBro.**
 [Visit site:]([https://thatonebro.onrender.com/](https://that-one-guy.vercel.app/))

Ever procrastinated even though you had an exam?Ever wished you didnt have to pay for a mentor who would keep checks on you?
well with that thought i built ThatOneBro...

## How it works?
Well so starting off this isnt just your daily ai chatbot, and although this first mvp looks kinda normal , but then again this is just the poc ,
for now you can chat with bro and ask him for help with your work , and as you go on blabbering about your tasks bro adds them to the dasboard and sorts them according to priority .
Finished a task? ask bro to mark it as completed.

## Screenshots : <img width="1422" height="924" alt="Screenshot 2026-12-02 181148" src="https://github.com/user-attachments/assets/928a799c-b328-4c7f-be39-b09e77bd84b6" />  <img width="1916" height="957" alt="Screenshot 2026-12-02 181159" src="https://github.com/user-attachments/assets/1fe22432-8c60-49db-8ea2-ebb92cbcb80f" />

 ## How it was built? 
 So it all started when i saw myself procrastinating and hitting concerning hours on valornt , what i wanted ?someone to keep me accountable and basically a mentor or an accountability partner , normal ai does exactly that ....but can your ai make live changes in a dashboard and make it interactive? First of all i wanted it to look like jrvis , so i used ai to give me the color codes , although i was sure of the color pallete , then i spend a concerning amount of time on the ui , and then the actual feature , different from the usual concept of <**make it work first and make it beautiful later.**> quoted text then i created the chat interface and added an ai model(OpenRouter btw) , then i gave it a JSON-based response format, validation logic, and integration with the dashboard .At first i thought id only use a reactive background that reacts to the cursor but then i kinda watched a nasa doc and got inspired from the cosmic web , theres an upcoming surprise in the next release XD. I couldnt figure out the part where the cursor doesnt have a normal trail but one that resembles a sine so it might feel slightly broken T_T.


## Tech Stack

| Component | Technology |
| --- | --- |
| Frontend | html, css, javascript |
| Backend | node.js, express |
| AI | openrouter API |
| Hosting | Render |
| Version control | Git, hithub |


## Running locally 
### What you need 
- item node.js and npm
- item an openrouter API key

  ### Clone repo and open the folder in a terminal

  *install dependencies*
  
  ``` bash
  npm install ```

*create a .env key for your api in the root*
``` bash
OPENROUTER_API_KEY=yourapihere
```

*start the server*
``` bash
node server.mjs
```

then open the application.

##Current limitation and upcoming improvements.
This is only the frist mvp and a poc, you can refer to the <How it works> quoted text part to know its current features and how it works and what can be done with it , upcoming improvements include , more reliable ai driven task management , better timers ,heatmaps and similar features , improved convo memory, user accounts and cloud synchronization , might change the ui too.

# AI usage discloser 
well so im no guy who was born with a techstack.exe embedded in his brain , i have learnt everything throughout the course just like everyone else , so for this project i used ai to help me with certain parts of code but i can assure no part was copy pasted from an ai as i only used the ai to understand the concept . also i used  ai to find compatible hex codes acc to my color pallete , development was carried out in VS Code.AI has served as a learning assistant and hasnt replaced the process.
