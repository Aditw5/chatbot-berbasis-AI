const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');

    if (sender === 'user') {
        msgDiv.classList.add('user-message');
    } else {
        msgDiv.classList.add('bot-message');
    }
    msgDiv.textContent = text;

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; 
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    addMessage('user', message);
    userInput.value = '';
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('message', 'bot-message');
    loadingDiv.textContent = "Sedang mengevaluasi data...";
    loadingDiv.id = "loading-msg";
    chatBox.appendChild(loadingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();
        document.getElementById('loading-msg').remove();

        if (data.reply) {
            addMessage('bot', data.reply);
        } else {
            addMessage('bot', "Maaf, terjadi kesalahan saat membaca data kalibrasi.");
        }

    } catch (error) {
        document.getElementById('loading-msg').remove();
        addMessage('bot', "Gagal terhubung ke server backend.");
        console.error(error);
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});