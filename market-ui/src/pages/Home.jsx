import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const cardStyle = {
    width: "250px",
    padding: "20px",
    borderRadius: "12px",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#1f2937",
          marginBottom: "10px",
        }}
      >
        Market Management System
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#6b7280",
          marginBottom: "40px",
        }}
      >
        Welcome to your business management dashboard
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {/* Orders */}
        <div
          style={{ ...cardStyle, background: "#2563eb" }}
          onClick={() => navigate("/orders/new")}
        >
          <h3>📦 New Order</h3>
          <p>Create and save customer orders</p>
        </div>

        <div
          style={{ ...cardStyle, background: "#16a34a" }}
          onClick={() => navigate("/orders/history")}
        >
          <h3>📋 Order History</h3>
          <p>View previous orders and sales</p>
        </div>

        {/* Products */}
        <div
          style={{ ...cardStyle, background: "#f59e0b" }}
          onClick={() => navigate("/products/add")}
        >
          <h3>🛒 Add Product</h3>
          <p>Add new products to inventory</p>
        </div>

        <div
          style={{ ...cardStyle, background: "#8b5cf6" }}
          onClick={() => navigate("/products/list")}
        >
          <h3>📦 Product List</h3>
          <p>View and manage products</p>
        </div>

        {/* Reports */}
        <div
          style={{ ...cardStyle, background: "#ef4444" }}
          onClick={() => navigate("/reports/daily")}
        >
          <h3>📊 Daily Sales</h3>
          <p>Today's sales report</p>
        </div>

        <div
          style={{ ...cardStyle, background: "#14b8a6" }}
          onClick={() => navigate("/reports/monthly")}
        >
          <h3>📈 Monthly Sales</h3>
          <p>Monthly business performance</p>
        </div>

        {/* Account */}
        <div
          style={{ ...cardStyle, background: "#64748b" }}
          onClick={() => navigate("/profile")}
        >
          <h3>👤 Profile</h3>
          <p>View and update account details</p>
        </div>

        <div
          style={{ ...cardStyle, background: "#dc2626" }}
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          <h3>🚪 Logout</h3>
          <p>Sign out from application</p>
        </div>
      </div>
    </div>
  );
}

export default Home;