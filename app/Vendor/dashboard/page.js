"use client";
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./VendorDashboard.css";

const dummyChartData = [
  { month: "Jan", earnings: 1000, orders: 5 },
  { month: "Feb", earnings: 1500, orders: 8 },
  { month: "Mar", earnings: 900, orders: 4 },
  { month: "Apr", earnings: 2000, orders: 10 },
  { month: "May", earnings: 1800, orders: 7 },
  { month: "Jun", earnings: 1200, orders: 6 },
];

export default function VendorDashboard() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    image: null,
    category: "",
    calories: "",
    fat: "",
    sugar: "",
    dietary: "",
  });

  const cellStyle = {
    padding: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
  };

  const [productList, setProductList] = useState([]);
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
      file: null,
      shopName: "",
      shopAddress: "",
    });

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

   useEffect(() => {
      const fetchVendorData = async () => {
        const token = localStorage.getItem("vendorToken");
        if (!token) return alert("Please login");
  
        try {
          const res = await fetch("http://localhost:5000/api/vendor/profile", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
  
            const result = await res.json();
            const data = result.vendor;
            console.log(data, 'data');
  
          if (res.ok) {
            setFormData((prev) => ({
              ...prev,
              name: data.name || "",
              email: data.email || "",
              shopName: data.shopName || "",
              shopAddress: data.shopAddress || "",
            }));
          }
        } catch (err) {
          console.error("Error fetching vendor profile:", err);
          alert("Something went wrong.");
        }
      };
  
      fetchVendorData();
    }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name.trim() || !product.price) {
      return alert("Name and price are required.");
    }

    if (!product.image) {
      return alert("Product image is required.");
    }

    console.log(product, "product");

    const formData = new FormData();
    formData.append("name", product.name.trim());
    formData.append("description", product.description.trim());
    formData.append("price", product.price);
    formData.append("category", product.category);
    formData.append("stock", product.stock ?? 0);
    formData.append("imageFile", product.image); // this will go into `req.file`

    // Flattened nutrition structure
    formData.append("nutrition[calories]", product.calories || "");
    formData.append("nutrition[fat]", product.fat || "");
    formData.append("nutrition[sugar]", product.sugar || "");
    formData.append("nutrition[dietary]", product.dietary || "");

    // Ingredients array
    if (Array.isArray(product.ingredients)) {
      product.ingredients.forEach((item, i) => {
        formData.append(`ingredients[${i}]`, item);
      });
    }
    // for (let [key, value] of formData.entries()) {
    //   console.log(`${key}:`, value);
    // }
    try {
      const response = await fetch("http://localhost:5000/api/products/", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("vendorToken")}`,
          // ❌ Do NOT manually set "Content-Type"
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully!");
        setProductList((prev) => [...prev, data]);
        // Reset form
      } else {
        alert(data.message || "Failed to add product");
      }
    } catch (error) {
      console.error("Product creation error:", error);
      alert("Server error during product upload");
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log(localStorage, "token");
        const response = await fetch(
          "http://localhost:5000/api/products/mine",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("vendorToken")}`,
            },
          }
        );
        const data = await response.json();

        if (response.ok) {
          setProductList(data.products || []);
        } else {
          alert(data.message || "Failed to fetch products");
        }
      } catch (error) {
        console.error("Fetch products error:", error);
        alert("Server error while fetching products");
      }
    };

    fetchProducts();
  }, []);
console.log(productList, "formData");
  return (
    <div className="vendor-dashboard">
      <h2>Welcome, {formData.name || "User"}!</h2>
      <p>
        <strong>Shop Name:</strong> {formData.shopName || "Not set"}
        <br />
        <strong>Shop Address:</strong> {formData.shopAddress || "Not set"}
      </p>

      <div className="filter-bar">
        <input type="text" placeholder="Search by name..." />
        <select>
          <option>All Categories</option>
          <option>Stick</option>
          <option>Sandwich</option>
          <option>Bowl</option>
        </select>
      </div>

      <h3>Earnings & Orders Chart</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={dummyChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="earnings"
              stroke="#f1c40f"
              name="Monthly Earnings (₹)"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="orders"
              stroke="#333"
              name="Orders Count"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <h4>Total Products</h4>
          <p>{productList.length}</p>
        </div>
        <div className="stat-card">
          <h4>Total Earnings</h4>
          <p>₹8,400</p>
        </div>
        <div className="stat-card">
          <h4>Total Orders</h4>
          <p>34</p>
        </div>
      </div>

      <section id="addproduct">
        <h3>Add Product</h3>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-12 col-md-6">
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Product Name"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="description"
              value={product.description}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Description"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="price"
              value={product.price}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Price"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="quantity"
              value={product.quantity}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Stock Quantity"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="file"
              name="image"
              onChange={handleInputChange}
              className="form-control"
            />
          </div>

          <div className="col-12 col-md-6">
            <select
              name="category"
              value={product.category}
              onChange={handleInputChange}
              className="form-select"
            >
              <option value="">Select Category</option>
              <option value="Stick">Stick</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Bowl">Bowl</option>
            </select>
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="calories"
              value={product.calories}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Calories (e.g. 250 kcal)"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="fat"
              value={product.fat}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Fat (e.g. 10g)"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="sugar"
              value={product.sugar}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Sugar (e.g. 15g)"
            />
          </div>

          <div className="col-12 col-md-6">
            <input
              type="text"
              name="dietary"
              value={product.dietary}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Dietary Info (e.g. Vegan)"
            />
          </div>

          <div className="col-12 text-center">
            <button type="submit" className="btn btn-warning fw-bold px-4">
              Add Product
            </button>
          </div>
        </form>
      </section>

      <h3>My Products</h3>

      {productList.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#fff3cd" }}>
              <th style={cellStyle}>Name</th>
              <th style={cellStyle}>Description</th>
              <th style={cellStyle}>Price</th>
              <th style={cellStyle}>Category</th>
              <th style={cellStyle}>Calories</th>
              <th style={cellStyle}>Fat</th>
              <th style={cellStyle}>Sugar</th>
              <th style={cellStyle}>Dietary Info</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {productList.map((item, index) => (
              <tr
                key={index}
                style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}
              >
                {/* <td style={cellStyle}>
                  {item.imagePreview && (
                    <img
                      src={item.imagePreview}
                      alt="preview"
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                </td> */}
                <td style={cellStyle}>{item.name}</td>
                <td style={cellStyle}>{item.description}</td>
                <td style={cellStyle}>₹{item.price}</td>
                <td style={cellStyle}>{item.category}</td>
                <td style={cellStyle}>{item.nutrition.calories}</td>
                <td style={cellStyle}>{item.nutrition.fat}</td>
                <td style={cellStyle}>{item.nutrition.sugar}</td>
                <td style={cellStyle}>{item.nutrition.dietary}</td>
                <td style={cellStyle}>
                  <button
                    style={{
                      backgroundColor: "#17c3e5",
                      color: "#fff",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "4px",
                    }}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
