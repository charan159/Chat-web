const socket = io('http://localhost:8000');

const form = document.getElementById('form-container');
const message = document.getElementById('userInput');
const messageContainer = document.querySelector(".container");

const audio = new Audio('notification.mp3');

const append = (message,position) =>{
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message');
    messageElement.classList.add(position);
    messageContainer.appendChild(messageElement);   
}

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const messageText = message.value;
    append(`You: ${messageText}`,'message-right');
    socket.emit('send',messageText);
    message.value = '';
});

socket.on('receive', data=>{
    append(`${data.name}: ${data.message}`,'message-left');
    audio.play(); 
});

socket.on('user-joined', name=>{
    append(`${name} joined the chat`,'message-center');
});

socket.on('left', name => {
    append(`${name} left the chat`,'message-center');
})

const Name = prompt("Enter your name to join");
socket.emit('new-user-joined', Name);