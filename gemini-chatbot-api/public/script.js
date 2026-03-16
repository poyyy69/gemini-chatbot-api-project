// script.js

document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  chatForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const userMessage = userInput.value.trim();
      if (!userMessage) return;

      addUserMessage(userMessage);
      userInput.value = '';

      const thinkingMessage = addBotMessage('Thinking...');

      try {
          const response = await fetch('/api/chat', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                  conversation: [{ role: 'user', text: userMessage }]
              })
          });

          if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          if (data.result) {
              removeChatMessage(thinkingMessage);
              addBotMessage(data.result);
          } else {
              removeChatMessage(thinkingMessage);
              addBotMessage('Sorry, no response received.');
          }
      } catch (error) {
          console.error('Failed to get response from server:', error);
          removeChatMessage(thinkingMessage);
          addBotMessage('Failed to get response from server.');
      }
  });

  function addUserMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', 'user');
  
    messageElement.textContent = message;
  
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function addBotMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', 'bot');
  
    messageElement.textContent = message;
  
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
  
    return messageElement;
  }

  function removeChatMessage(messageElement) {
      chatBox.removeChild(messageElement);
  }
});
