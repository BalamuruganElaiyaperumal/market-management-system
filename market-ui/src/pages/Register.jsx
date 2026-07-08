import { useState } from "react";
import apiClient from "../api/client";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaBuilding,
  FaPhone,
  FaStore,
  FaMapMarkerAlt
} from "react-icons/fa";

function Register() {
  const [user, setUser] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    ownerName: "",
    businessName: "",
    mobileNo: "",
    role: "SHOP",
    address: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const inputWrapperStyle = {
  position: "relative",
};

const iconStyle = {
  position: "absolute",
  left: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#6b7280",
  fontSize: "15px",
};



  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    setMessage("");

    if (user.password !== user.confirmPassword) {
      setMessage("Password and Confirm Password do not match");
      setMessageType("error");
      return;
    }

    const payload = {
  email: user.email,
  password: user.password,
  ownerName: user.ownerName,
  businessName: user.businessName,
  mobileNo: user.mobileNo,
  address: user.address,
  role: user.role,
  activeStatus: true,
};

    setLoading(true);

    try {
      const response = await apiClient.post("/users/save", payload);

      // BaseDTO: statusCode 0 = success, 1 = error
      if (response.data?.statusCode === 1) {
        setMessage(
          response.data.errorDescription ||
            response.data.message ||
            "Registration Failed"
        );
        setMessageType("error");
        return;
      }

      setMessage(response.data.message || "User Registered Successfully");
      setMessageType("success");

      setUser({
        email: "",
        password: "",
        confirmPassword: "",
        ownerName: "",
        businessName: "",
        mobileNo: "",
        role: "SHOP",
        address: "",
      });


// 2 seconds apram Login page-ku redirect
setTimeout(() => {
  navigate("/login");
}, 2000);

    } catch (error) {
      const errorMessage =
        error.response?.data?.errorDescription ||
        error.response?.data?.message ||
        "Registration Failed";

      setMessage(errorMessage);
      setMessageType("error");

      console.error(error);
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

  return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: "url('/images/market-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div
  style={{
    width: "700px",
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(8px)",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  }}
>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#1e293b",
          }}
        >
          Registration
        </h2>

        {message && (
          <div
            style={{
              marginBottom: "15px",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
              color: "#fff",
              backgroundColor:
                messageType === "success" ? "#16a34a" : "#dc2626",
            }}
          >
            {message}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          <div style={inputWrapperStyle}>
  <FaEnvelope style={iconStyle} />

  <input
    style={inputStyle}
    type="email"
    name="email"
    placeholder="Email"
    value={user.email}
    onChange={handleChange}
  />
</div>
<div style={inputWrapperStyle}>
  <FaLock style={iconStyle} />
  <input
    style={inputStyle}
    type="password"
    name="password"
    placeholder="Password"
    value={user.password}
    onChange={handleChange}
  />
</div>

          <div style={inputWrapperStyle}>
  <FaLock style={iconStyle} />
  <input
    style={inputStyle}
    type="password"
    name="confirmPassword"
    placeholder="Confirm Password"
    value={user.confirmPassword}
    onChange={handleChange}
  />
</div>
<div style={inputWrapperStyle}>
  <FaUser style={iconStyle} />
  <input
    style={inputStyle}
    type="text"
    name="ownerName"
    placeholder="Owner Name"
    value={user.ownerName}
    onChange={handleChange}
  />
</div>

         <div style={inputWrapperStyle}>
  <FaBuilding style={iconStyle} />
  <input
    style={inputStyle}
    type="text"
    name="businessName"
    placeholder="Business Name"
    value={user.businessName}
    onChange={handleChange}
  />
</div>
<div style={inputWrapperStyle}>
  <FaPhone style={iconStyle} />
  <input
    style={inputStyle}
    type="text"
    name="mobileNo"
    placeholder="Mobile Number"
    value={user.mobileNo}
    onChange={handleChange}
  />
</div>

        <div style={inputWrapperStyle}>
  <FaStore style={iconStyle} />

  <select
    style={inputStyle}
    name="role"
    value={user.role}
    onChange={handleChange}
  >
    <option value="SHOP">SHOP</option>
    <option value="HOTEL">HOTEL</option>
    <option value="MANDAPAM">MANDAPAM</option>
    <option value="BAR">BAR</option>
  </select>
</div>
         
          <div
  style={{
    position: "relative",
    gridColumn: "1 / span 2",
  }}
>
  <FaMapMarkerAlt
  style={{
    position: "absolute",
    left: "12px",
    top: "14px",
    color: "#6b7280",
    fontSize: "15px",
  }}
/>

  <textarea
  style={{
    ...inputStyle,
    height: "80px",
    fontFamily: "inherit",
    fontSize: "14px",
    resize: "none",
  }}
  name="address"
  placeholder="Address"
  value={user.address}
  onChange={handleChange}
/>
</div>
        </div>

        <button
          type="button"
          onClick={handleRegister}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: loading ? "#93b4f5" : "#2563eb",
            color: "white",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}

export default Register;
