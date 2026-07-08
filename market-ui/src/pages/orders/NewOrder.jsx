import { useEffect, useState, useMemo } from "react";
import apiClient from "../../api/client";


function NewOrder() {

    const [products, setProducts] = useState([]);
    const [productId, setProductId] = useState("");
    const [category, setCategory] = useState("");
    const [units, setUnits] = useState([]);
    const [selectedUnit, setSelectedUnit] = useState("");
    const [quantity, setQuantity] = useState("");
    const [orderItems, setOrderItems] = useState([]);

    // ✅ Fix 1: Derived from products state via useMemo, not inside useEffect
    const uniqueProducts = useMemo(() => {
        return [...new Map(products.map(item => [item.id, item])).values()];
    }, [products]);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const payload = { dataCode: "PRODUCT_DROPDOWN" };
            const response = await apiClient.post("/customdata/getdata", payload);

            console.log("Response =", response);
            console.log("Data =", response.data);
            console.log("Products =", response.data.responseContent);

            setProducts(response.data.responseContent);
        } catch (e) {
            console.error("API Error =", e);
        }
    };

    const handleProductChange = (e) => {
        const id = Number(e.target.value);
        setProductId(id);

        // ✅ Fix 2: Removed stray `products.map(item =>` line, fixed missing closing `}`
        const product = products.find(x => x.id === id);

        if (product) {
            setCategory(product.category_name);
            const unitList = products.filter(x => x.id === id);
            setUnits(unitList);
            setSelectedUnit("");
        }
    }; // ✅ Fix 3: Properly closed

    const addItem = () => {
        if (!productId || quantity === "") {
            alert("Select Product and Enter Quantity");
            return;
        }

        const product = products.find(x => x.id === productId);

        setOrderItems([
            ...orderItems,
            {
                productId: product.id,
                productName: product.product_name,
                category: product.category_name,
                unit: units.find(x => x.unit_id == selectedUnit)?.unit_name,
                quantity: quantity
            }
        ]);

        setProductId("");
        setCategory("");
        setUnits([]);
        setSelectedUnit("");
        setQuantity("");
    };

    const saveOrder = () => {
        console.log(orderItems);
        alert("Order Ready For Save API");
    };

    return (
        <div style={{ width: "90%", margin: "30px auto" }}>
            <h2>New Order</h2>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                    <tr>
                        <td>
                            <label>Product</label>
                            <select
                                value={productId}
                                onChange={handleProductChange}
                                style={{ width: "100%", padding: "10px" }}
                            >
                                <option value="">Select Product</option>
                                {/* ✅ Fix 4: uniqueProducts now correctly available here */}
                                {uniqueProducts.map(item => (
                                    <option key={item.id} value={item.id}>
                                        {item.product_name}
                                    </option>
                                ))}
                            </select>
                        </td>

                        <td>
                            <label>Category</label>
                            <input
                                value={category}
                                readOnly
                                style={{ width: "100%", padding: "10px" }}
                            />
                        </td>

                        <td>
                            <label>Unit</label>
                            <select
                                value={selectedUnit}
                                onChange={(e) => setSelectedUnit(e.target.value)}
                                style={{ width: "100%", padding: "10px" }}
                            >
                                <option value="">Select Unit</option>
                                {units.map((item) => (
                                    <option key={item.unit_id} value={item.unit_id}>
                                        {item.unit_name}
                                    </option>
                                ))}
                            </select>
                        </td>

                        <td>
                            <label>Quantity</label>
                            <input
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                style={{ width: "100%", padding: "10px" }}
                            />
                        </td>

                        <td style={{ verticalAlign: "bottom" }}>
                            <button onClick={addItem} style={{ padding: "10px 20px" }}>
                                Add
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>

            <br />

            <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Unit</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {orderItems.map((item, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.productName}</td>
                            <td>{item.category}</td>
                            <td>{item.unit}</td>
                            <td>{item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <button
                onClick={saveOrder}
                style={{
                    padding: "12px 30px",
                    background: "#16a34a",
                    color: "#fff",
                    border: "none",
                    cursor: "pointer"
                }}
            >
                Save Order
            </button>
        </div>
    );
}

export default NewOrder;