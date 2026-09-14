const MessageList = ({ messages }) => {
  return (
    <div className="message-list">
      {messages.map((message) => (
        <div key={message.id} className="message">
          <span className="message__author">{message.username}</span>
          <span className="message__text">{message.body}</span>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
