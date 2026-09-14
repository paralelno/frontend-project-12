import { useCallback, useEffect, useState } from "react";
import Sidebar from "./Sidebar.jsx";
import MessageList from "./MessageList.jsx";
import MessageForm from "./MessageForm.jsx";
import { api } from "../api.js";

const App = ({ socket }) => {
  const [currentUser, setCurrentUser] = useState(
    () => localStorage.getItem("hexlet_username") || null
  );
  const [channels, setChannels] = useState([]);
  const [activeChannel, setActiveChannel] = useState(null);
  const [messages, setMessages] = useState([]);

  const handleLogin = useCallback(async (username, password) => {
    const data = await api.login(username, password);
    setCurrentUser(data.username);
  }, []);

  const handleSignup = useCallback(async (username, password) => {
    const data = await api.signup(username, password);
    setCurrentUser(data.username);
  }, []);

  const loadChannels = useCallback(async () => {
    try {
      const data = await api.getChannels();
      setChannels(data);
      if (data.length) setActiveChannel(data[0].id);
    } catch {
      // без токена каналы не загрузятся — это нормально до авторизации
    }
  }, []);

  const loadMessages = useCallback(async () => {
    if (!activeChannel) return;
    try {
      const data = await api.getMessages({ channel: activeChannel });
      setMessages(data);
    } catch {
      // сообщение о сбое не критично на первом шаге
    }
  }, [activeChannel]);

  useEffect(() => {
    if (currentUser) loadChannels();
  }, [currentUser, loadChannels]);

  useEffect(() => {
    if (currentUser) loadMessages();
  }, [currentUser, activeChannel, loadMessages]);

  useEffect(() => {
    const handleNewMessage = (message) => {
      if (String(message.channelId) === String(activeChannel)) {
        setMessages((current) => [...current, message]);
      }
    };

    socket.on("newMessage", handleNewMessage);
    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, activeChannel]);

  return (
    <div className="app">
      <Sidebar
        channels={channels}
        activeChannel={activeChannel}
        onSelectChannel={setActiveChannel}
        currentUser={currentUser}
        onLogout={() => {
          api.logout();
          setCurrentUser(null);
          setMessages([]);
        }}
      />
      <main className="messages">
        <MessageList messages={messages} />
        <MessageForm
          socket={socket}
          currentUser={currentUser}
          onLogin={handleLogin}
          onSignup={handleSignup}
        />
      </main>
    </div>
  );
};

export default App;
