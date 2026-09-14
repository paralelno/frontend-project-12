import { useState } from "react";
import { Formik, Form, Field } from "formik";
import { api } from "../api.js";

const MessageForm = ({ socket, currentUser, onLogin, onSignup }) => {
  const [authMode, setAuthMode] = useState("login");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleAuth = async (values) => {
    setError("");
    try {
      if (authMode === "signup") {
        onSignup(values.username, values.password);
      } else {
        onLogin(values.username, values.password);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSend = async (values, { setSubmitting }) => {
    setSending(true);
    setError("");
    try {
      const message = await api.sendMessage(values.text);
      socket.emit("newMessage", message);
      values.text = "";
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
      setSubmitting(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="auth">
        <h2>{authMode === "login" ? "Вход" : "Регистрация"}</h2>
        <Formik
          initialValues={{ username: "", password: "" }}
          onSubmit={handleAuth}
        >
          {({ isSubmitting }) => (
            <Form>
              <Field name="username" placeholder="Логин" required />
              <Field name="password" type="password" placeholder="Пароль" required />
              {error && <p className="auth__error">{error}</p>}
              <button type="submit" disabled={isSubmitting}>
                {authMode === "login" ? "Войти" : "Зарегистрироваться"}
              </button>
            </Form>
          )}
        </Formik>
        <button type="button" className="auth__toggle" onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}>
          {authMode === "login" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Вход"}
        </button>
      </div>
    );
  }

  return (
    <div className="message-form">
      <Formik
        initialValues={{ text: "" }}
        onSubmit={handleSend}
      >
        {({ values, setSubmitting, setFieldValue }) => (
          <Form onSubmit={(e) => { e.preventDefault(); }}>
            <Field
              name="text"
              component="textarea"
              rows={2}
              placeholder="Введите сообщение..."
              onChange={(e) => setFieldValue("text", e.target.value)}
            />
            {error && <p className="message-form__error">{error}</p>}
            <button type="button" disabled={sending || !values.text} onClick={() => handleSend(values, { setSubmitting })}>
              Отправить
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default MessageForm;
