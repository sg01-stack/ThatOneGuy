const orb = document.getElementById("bro-orb");
const chatPanel =document.querySelector(".chat-panel");
const chatScreen = document.getElementById("chat-screen");
const startButton= document.getElementById("start-button");
const backButton= document.getElementById("back-button");
const chatForm= document.getElementById("chat-form");
const chatInput= document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
let chatOpen = false;
let transitioning = false;
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function morphChat(opening) {
    if(transitioning || chatOpen === opening)
        return;

    transitioning=true;
    const orbRect = orb.getBoundingClientRect();
    if(opening)
        chatScreen.hidden = false;

    const panelRect =  chatPanel.getBoundingClientRect();
    const orbX= orbRect.left+orbRect.width /2;
    const orbY=orbRect.top+orbRect.height /2;
    const panel1X = panelRect.left + panelRect.width /2;
    const panel1Y=panelRect.top + panelRect.height/2;
    const offsetX= orbX- panel1X;
    const offsetY= orbY - panel1Y;
    const scaleX=orbRect.width/panelRect.width;
    const scaleY = orbRect.height/panelRect.height;
    const small = {
        transform: `translate(${offsetX}px,${offsetY}px) scale(${scaleX}, ${scaleY})`,
        borderRadius: "999px",
        opacity:0.83
    };
    const large = {
        transform: "translate(0,0) scale(1,1)",
        borderRadius: "24px",
        opacity: 1
    };
    if(opening){
        document.body.classList.add("chat-open");
        chatScreen.classList.add("is-visible");
       }
        
        const animation = chatPanel.animate(opening?[small,large]:[large,small],
            {duration: reducedMotion.matches ? 0:650, easing:"cubic-bezier(0.22,1,0.36, 1)",
                fill: "forwards"
            }
        );
        animation.finished.then(() => {
            animation.cancel();
            chatOpen = opening;
            transitioning = false;
            if(opening) 
                chatInput.focus();
            else { chatScreen.classList.remove("is-visible");chatScreen.hidden=true;
            document.body.classList.remove("chat-open");
            orb.focus();
}

        });
    }

    orb.addEventListener("click",()=>{morphChat(true);});

startButton.addEventListener("click",()=>{morphChat(true);});


    backButton.addEventListener("click",()=>{morphChat(false);});

    document.addEventListener("keydown",(e)=>{
        if(e.key === "Escape" && chatOpen)
            morphChat(false);
    });

    function addMessage(text, className) {
        const message = document.createElement("div");
        message.classList.add("message", className);
        message.textContent = text;
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;

    }
let chatHistory = [];

    chatForm.addEventListener("submit",async(e)=>{
        e.preventDefault();
        const text = chatInput.value.trim();
        if(!text) 
            return;
addMessage(text, "user-message");
chatInput.value="";
chatHistory.push({ role: "user", content: text });
try {
    const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"},
        body: JSON.stringify({ message: text, history: chatHistory.slice(-9,-1), tasks: tasks  })
    });

    const data = await response.json();
    if(!response.ok) 
       throw new Error(data.error || "Bro shi went wrong");
    
        addMessage(data.reply, "bro-message");
        if(Array.isArray(data.tasks)) {
            saveTasks(data.tasks);
        }
        chatHistory.push({ role: "assistant", content: data.reply });

}
catch (error) {
    console.error(error);
    addMessage("Bro shi went wrong, mind repeating?", "bro-message");
}
    
    }) ;


   





   const taskCards = document.querySelectorAll(".task-card");
   let tasks = JSON.parse(localStorage.getItem("broTasks") || "[]");

   function renderTasks() {
    taskCards.forEach((card, index) => {
        const task = tasks[index];   
    card.querySelector("h3").textContent = task? task.title: "None";
     card.querySelector("p").textContent = task? task.details: "No task assigned";
      card.querySelector(".task-status").textContent = task? task.status: "Empty";
      card.classList.toggle("urgent", task?.status === "urgent");
    
});
   }

   function saveTasks(newTasks) {
    tasks = newTasks.slice(0,4);
    localStorage.setItem("broTasks", JSON.stringify(tasks));
    renderTasks();
   }
   renderTasks();