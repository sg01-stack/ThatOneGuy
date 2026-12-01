const orb = document.getAnimations.getElementId("bro-orb");
const chatPanel =document.getElementById(".chat-panel");
const chatScreen = document.querySelector("chat-screem");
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
    const orbReact = orb.getBoundingClientRect();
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
        transform: `translate(${offsetX}px,${scaleY})`, borderRadius: "999px",
        opacity:0.85
    };
    if(opening){
        document.body.classList.add("chat-open");
        chatScreen.classList.add("is-visible");
       }
        else
            chatScreen.classList.remove("is-visible");
        
        const animation = chatPanel.animate(opening?[small,large]:[large,small],
            {duration: reducedMotion.matches ? 0:650, easing: "cubic-beizer(0.22,1,0.36, 1)",
                fill: "forwards"
            }
        );
        animation.finished.then(() => {
            animation.cancel();
            chatOpen = opening;
            transitioning = false;
            if(opening) 
                chatInput.focus();
            else { chatScreen.hidden=true;
            document.body.classList.remove("chat-op en");
            orb.focus();
}

        });
    }

    orb.addEventListener("click ",()=>{morphChat(true);});

startButtom.addEventListener("click",()=>{morphChat(true);});


    backButton.addEventListener("click",()=>{morphChat(false);});

    document.addEventListener("keydown",(e)=>{
        if(e.key === "Escape" && chatOpen)
            morphChat(false);
    });

    function addMessage(text, className) {
        const message = document.createElement("div");
        message.classList.add("chat-message", className);
        message.textContent = text;
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;

    }

    charForm.addEventListener("submit",(e)=>{
        event.preventDefault();
        const text = chatInput.value.trim();
        if(!text) 
            return;
addMessage(text, "user-message");
chatInput.value="";
addMessage("Hey man , i can see yo mesgs now" + " " + "connect the ai first to speak dumbahh" + " ",
    "bro-message");
   } ) ;
