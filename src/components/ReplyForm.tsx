import React, { useState } from 'react';

const ReplyForm: React.FC = () => {
  const [reply, setReply] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add logic to send reply via API
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        placeholder="Type your reply..."
      />
      <button type="submit">Send Reply</button>
    </form>
  );
};

export default ReplyForm;