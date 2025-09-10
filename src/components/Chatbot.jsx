// import { useState, useEffect, useRef } from 'react';

// function Chatbot() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState('');
//   const chatLogRef = useRef(null);

//   const sendMessage = () => {
//     if (!input.trim()) return;
//     setMessages([...messages, { text: input, type: 'user' }]);
//     setTimeout(() => {
//       setMessages((prev) => [
//         ...prev,
//         { text: 'Merci pour votre question. Un agent virtuel vous répondra bientôt.', type: 'bot' }
//       ]);
//     }, 500);
//     setInput('');
//   };

//   useEffect(() => {
//     if (chatLogRef.current) {
//       chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
//     }
//   }, [messages]);

//   return (
//     <div className="chatbot">
//       <div id="chat-log" ref={chatLogRef} className="chat-log">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`chat-message ${msg.type === 'user' ? 'user' : 'bot'}`}
//           >
//             <span>{msg.type === 'user' ? '🧑' : '🤖'}</span>
//             <p>{msg.text}</p>
//           </div>
//         ))}
//       </div>
//       <div className="chat-input-container">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
//           placeholder="Posez votre question..."
//           className="chat-input"
//         />
//         <button
//           onClick={sendMessage}
//           className="chat-button"
//         >
//           Envoyer
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Chatbot;





import { useState, useEffect, useRef } from 'react';

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const chatLogRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, type: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const response = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: input }),
      });

      const data = await response.json();
      const botMessage = { text: data.answer, type: 'bot' };
      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error("Erreur de requête vers le chatbot :", error);
      const errorMessage = {
        text: "❌ Une erreur est survenue. Vérifiez que le serveur est bien lancé.",
        type: 'bot',
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  useEffect(() => {
    if (chatLogRef.current) {
      chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chatbot">
      <div id="chat-log" ref={chatLogRef} className="chat-log">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.type === 'user' ? 'user' : 'bot'}`}
          >
            <span>{msg.type === 'user' ? '🧑' : '🤖'}</span>
            {msg.type === 'bot' && msg.text.includes("→") ? (
              <ul>
                {msg.text.split("→").map((item, i) => (
                  <li key={i}>{item.trim()}</li>
                ))}
              </ul>
            ) : (
              // <p>{msg.text}</p>
              <div dangerouslySetInnerHTML={{ __html: msg.text }} />
            )}
          </div>
        ))}
      </div>
      <div className="chat-input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Posez votre question..."
          className="chat-input"
        />
        <button
          onClick={sendMessage}
          className="chat-button"
        >
          Envoyer
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
