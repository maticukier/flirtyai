import { useState } from "react";
import "./index.css";
import logo from "./assets/fai.png"; // ✅ Import correcto para Vite

export default function App() {
  const [chats] = useState(["Joanna", "Lusy", "Mitria"]);
  const [active, setActive] = useState(null);
  const [message, setMessage] = useState("");

  return (
       <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar__logo">
          <img src={logo} alt="FlirtyAI Logo" className="sidebar__logo-img" />
         
        </div>


        <div className="p-2">
          <button className="btn sidebar__btn-new">+ New Chat</button>
          <div className="space-y-1">
            {chats.map((c, i) => (
              <button
                key={i}
                onClick={() => setActive(c)}
                className={`sidebar__chat-btn ${
                  active === c
                    ? "sidebar__chat-btn--active"
                    : "sidebar__chat-btn--inactive"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar__footer">
          <button className="sidebar__footer-btn">Clear conversations</button>
          <button className="sidebar__footer-btn">Dark mode</button>
          <button className="sidebar__footer-btn">Updates & FAQ</button>
          <button className="sidebar__footer-btn">Log out</button>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="main__header">
          <h1 className="main__title">FlirtyAI</h1>
          {!active && (
            <p className="main__subtitle">
              Comienza esta aventura en donde conocerás tu nuevo amor
            </p>
          )}
        </header>

        <div className="main__content">
          {active ? (
            <div className="text-center text-gray-500">
              <p>
                Chat con <strong>{active}</strong> pronto aquí 💌
              </p>
            </div>
          ) : null}
        </div>

        <footer className="main__footer">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!message.trim()) return;
              console.log("Enviar:", message);
              setMessage("");
            }}
            className="flex gap-2"
          >
            <input
              className="input flex-1"
              placeholder="Escribí un mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">
              →
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}
