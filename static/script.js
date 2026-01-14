const chat = document.getElementById("chat");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = sender;
    msg.innerText = text;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

function botReply(userText) {
    const text = userText.toLowerCase();

    if (text.includes("aws")) {
        return "AWS is Amazon's cloud platform offering compute, storage, and networking services.";
    } 
    else if (text.includes("devops")) {
        return "DevOps combines development and operations to deliver software faster and reliably.";
    } 
    else if (text.includes("cloud")) {
        return "Cloud computing lets you use servers, storage, and databases over the internet.";
    }
    else {
        return "I’m not sure yet 🤔 Can you ask something related to cloud or DevOps?";
    }
}

function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    userInput.value = "";

    addMessage("Typing...", "bot typing");

    setTimeout(() => {
        const typing = document.querySelector(".typing");
        if (typing) typing.remove();

        const reply = botReply(text);
        addMessage(reply, "bot");
    }, 700);
}

function handleEnter(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}
