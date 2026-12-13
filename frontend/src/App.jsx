
import { useState } from "react";
import Login from "./components/Login";
import AppDashboard from "./AppDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [activePage, setActivePage] = useState("Dashboard");

  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const menuItems = [
    "Dashboard",
    "All Documents",
    "Pending Documents",
    "Approved Documents",
    "Rejected Documents"
  ];

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <h2 className="sidebar-title">📄 DocVerify</h2>

        <p className="sidebar-label">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={
                activePage === item
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <main className="main-content">

        <header className="app-header">
          <div className="header-brand">
            <h2>{activePage}</h2>
            <p>Document Verification Admin Panel</p>
          </div>

          <div className="header-user">
            <span>Welcome, {user.name}</span>
          </div>
        </header>

        <AppDashboard />

      </main>
    </div>
  );
}

export default App;
