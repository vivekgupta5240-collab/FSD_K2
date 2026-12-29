
function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    input.value = "";

    setTimeout(() => {
        let reply = getBotReply(message);
        addMessage(reply, "bot-message");
    }, 500);
}

function addMessage(message, className) {
    let chatBox = document.getElementById("chat-box");

    let messageDiv = document.createElement("div");
    messageDiv.className = className;
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! Nice to meet you 😊";
    }

    else if (message.includes("how are you")) {
        return "I'm doing great! How about you?";
    }

    else if (message.includes("your name")) {
        return "I'm your simple JavaScript chatbot!";
    }

    else if (message.includes("help")) {
        return "Sure! Tell me what you need help with.";
    }

    else if (message.includes("time")) {
        return "Current time is " + new Date().toLocaleTimeString();
    }

    else if (message.includes("date")) {
        return "Today's date is " + new Date().toLocaleDateString();
    }

    else if (message.includes("bye")) {
        return "Goodbye! Have a wonderful day 👋";
    }

    else {
        return "Sorry, I don't understand that. Can you ask something else?";
    }
}

function handleKey(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}
