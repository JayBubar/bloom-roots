// File: src/components/communication/MessageBox.tsx

import React from 'react';
import './MessageBox.css'; // We'll create this next

const MessageBox = () => {
  return (
    <div className="message-box-container">
      <h2 className="message-box-title">Secure Messages</h2>
      <div className="message-thread">
        <p className="message-placeholder">Your message history with the teacher will appear here.</p>
      </div>
      <div className="message-input-area">
        <textarea placeholder="Type your message here..." />
        <button>Send</button>
      </div>
    </div>
  );
};

export default MessageBox;