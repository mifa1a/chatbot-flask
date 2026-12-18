const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const messages = document.getElementById('chatMessages');

function resizeInput() {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
}

function formatTime() {
    return new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit' }).format(new Date());
}

function addMessage(text, sender) {
    const article = document.createElement('article');
    article.className = `message message--${sender}`;
    article.innerHTML = `
        <div class="message-content">
            <p></p>
            <time>${formatTime()}</time>
        </div>
    `;
    article.querySelector('p').textContent = text;
    messages.appendChild(article);
    messages.scrollTop = messages.scrollHeight;
}


form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    sendMessage();
    input.value = '';
    resizeInput();
    input.focus();
});

input.addEventListener('input', resizeInput);
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
    }
});

function sendMessage() {
    fetch('/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: input.value.trim() })
    })
    .then(response => response.json())
    .then(data => {
        addMessage(data.reply, 'bot');
    });
}