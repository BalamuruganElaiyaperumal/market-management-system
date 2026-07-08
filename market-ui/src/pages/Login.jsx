import { useState } from "react";
import apiClient from "../api/client";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await apiClient.post("/users/login", login);

      if (response.data.statusCode === 1) {
        setMessage(
          response.data.errorDescription ||
            response.data.message
        );
        setMessageType("error");
        return;
      }

      // Save JWT Token
const token = response.data.responseContent.token;
localStorage.setItem("token", token);

console.log("Saved Token :", token);

      setMessage(response.data.message);
      setMessageType("success");

      setTimeout(() => {
        navigate("/home");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.errorDescription ||
          error.response?.data?.message ||
          "Login Failed"
      );

      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

 const inputStyle = {
  width: "100%",
  padding: "12px 12px 12px 40px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const inputWrapperStyle = {
  position: "relative",
};

const iconStyle = {
  position: "absolute",
  left: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#6b7280",
};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "#fff",
          borderRadius: "15px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Login
        </h2>

        {message && (
          <div
            style={{
              marginBottom: "15px",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
              color: "#fff",
              backgroundColor:
                messageType === "success"
                  ? "#16a34a"
                  : "#dc2626",
            }}
          >
            {message}
          </div>
        )}

        <div style={inputWrapperStyle}>
  <FaEnvelope style={iconStyle} />

  <input
    style={inputStyle}
    type="email"
    name="email"
    placeholder="Email"
    value={login.email}
    onChange={handleChange}
  />
</div>
<div
  style={{
    ...inputWrapperStyle,
    marginTop: "15px",
  }}
>
  <FaLock style={iconStyle} />

  <input
    style={inputStyle}
    type="password"
    name="password"
    placeholder="Password"
    value={login.password}
    onChange={handleChange}
  />
</div>

        <button
          type="button"
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
           background: "#16a34a",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
          }}
        >
          Don't have an account?
          <span
            style={{
              color: "#2563eb",
              cursor: "pointer",
              marginLeft: "5px",
            }}
            onClick={() => navigate("/")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;