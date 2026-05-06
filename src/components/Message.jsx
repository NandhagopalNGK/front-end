import React, { useState } from "react";
import "../css/Message.css";

const Message = ({ productId, receiverId }) => {
  const [content, setContent] = useState("");

  const sendMessage = async () => {
    const senderId = localStorage.getItem("userId");
    try {
      const response = await fetch("http://localhost:8080/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ senderId, receiverId, productId, content })
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setContent(""); // clear input after send
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className="message-box">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your message to seller..."
        className="message-input"
      />
      <button onClick={sendMessage} className="send-btn">
        Send
      </button>
    </div>
  );
};

export default Message;
