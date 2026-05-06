import React, { useEffect, useState } from "react";
import "../css/Messages.css";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const userId = localStorage.getItem("userId");
  

  useEffect(() => {
    if (!userId) return;

    Promise.all([
      fetch(`http://localhost:8080/api/messages/sender/${userId}`, {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      }).then(res => res.json()),
      fetch(`http://localhost:8080/api/messages/receiver/${userId}`, {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      }).then(res => res.json())
    ])
      .then(([sent, received]) => {
        setMessages([...sent, ...received]);
      })
      .catch(err => console.error("Error fetching messages:", err));
  }, [userId]);

  const chats = messages.reduce((acc, msg) => {
    const key = `${msg.senderId}-${msg.productId}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(msg);
    return acc;
  }, {});

  const deleteMessage = async (id) => {
  try {
    const response = await fetch(`http://localhost:8080/api/messages/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    });
    if (response.ok) {
      // remove from state
      const updated = messages.filter(msg => msg.id !== id);
      setMessages(updated);

      // if current chat becomes empty, reset selectedChat
      const updatedChats = updated.reduce((acc, msg) => {
        const key = `${msg.senderId}-${msg.productId}`;
        if (!acc[key]) acc[key] = [];
        acc[key].push(msg);
        return acc;
      }, {});
      if (!updatedChats[selectedChat]) {
        setSelectedChat(null);
      }
    } else {
      alert("Failed to delete message");
    }
  } catch (err) {
    console.error("Error deleting message:", err);
  }
};



  return (
    <div className="messages-container">
      {/* Left Sidebar */}
      <div className="chat-list">
        <h3>My Chats</h3>
        {Object.keys(chats).map(key => {
          const chat = chats[key];
          const firstMsg = chat[0];
          return (
            <div
              key={key}
              className={`chat-item ${selectedChat === key ? "active" : ""}`}
              onClick={() => setSelectedChat(key)}
            >
              <span className="chat-icon">💬</span>
              <div>
                <p className="chat-username">{firstMsg.senderUsername}</p>
                <p className="chat-product">{firstMsg.productTitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Panel */}
      <div className="chat-window">
        {!selectedChat ? (
          <div className="empty-chat">
            <span className="empty-icon">📭</span>
            <p>Select a chat to view conversation</p>
          </div>
        ) : (
          <div className="conversation">
            {chats[selectedChat].map(msg => (
              <div key={msg.id} className="message-bubble">
                <h2>{msg.productTitle}</h2>
                <h3>Chat with: {msg.receiverUsername}</h3>
                <p><strong>{msg.senderUsername}:</strong> {msg.content}</p>
                <span className="timestamp">
                  {new Date(msg.timestamp).toLocaleString()}
                </span>
                <button 
                    onClick={() => deleteMessage(msg.id)} 
                    className="delete-btn"
                  >
                    🗑 Delete
                  </button>
              </div>
            
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
