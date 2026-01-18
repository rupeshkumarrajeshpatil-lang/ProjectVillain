import { useState } from "react";
import Login from "./pages/login.jsx";
import Registration from "./pages/Registration.jsx";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  return (
    <div>
      {currentPage === "register" && <Registration />}

      {currentPage === "login" &&
        (isLoggedIn ? (
          <h1>Welcome, Admin!</h1>
        ) : (
          <Login onLogin={() => setIsLoggedIn(true)} />
        ))}

      <br />

      {currentPage === "login" ? (
        <button onClick={() => setCurrentPage("register")}>
          Go to Register
        </button>
      ) : (
        <button onClick={() => setCurrentPage("login")}>
          Go to Login
        </button>
      )}
    </div>
  );
}

export default App;g