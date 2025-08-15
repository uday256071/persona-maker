import React, { useState, useEffect, useRef } from 'react';
import { getAiResponse } from './api';
import './App.css';

const personaImage = 'https://avatars.githubusercontent.com/u/11613311?v=4';

const initialMessages = [
  {
    role: 'assistant',
    content: 'I am Hitesh Choudhary, ask me anything about tech, startups, or chai!',
  },
];

function App() {
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!userInput.trim()) return;

    const userMessage = { role: 'user', content: userInput };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    const aiResponse = await getAiResponse(newMessages);
    const assistantMessage = { role: 'assistant', content: aiResponse };

    setMessages(prevMessages => [...prevMessages, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={personaImage} className="persona-image" alt="persona" />
        <h1>Hitesh Choudhary AI</h1>
      </header>
      <main>
        <div className="response-area">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <p className="response-text">{msg.content}</p>
            </div>
          ))}
          {isLoading && (
            <div className="message assistant">
              <div className="loader"></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSubmit} className="input-form">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask Hitesh anything..."
            className="input-field"
            disabled={isLoading}
          />
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Thinking...' : 'Send'}
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;