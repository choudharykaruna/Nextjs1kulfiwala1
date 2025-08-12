"use client"

import React, { useState, useEffect } from "react";
import Link from 'next/link';


const KulfiCartPage = () => {
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        mobile: '',
        isDefault: false
    });
    const [couponCode, setCouponCode] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('online');
    const [agreeTerms, setAgreeTerms] = useState(false);

    // Sample cart items - replace with your actual cart data
    const [cartItems, setCartItems] = useState([
       
    ]);
    const API_BASE = "http://localhost:5000/api";
       

    const subtotal = cartItems.reduce((total, item) => total + (item.productId.price * item.productId.quantity), 0);
    const total = subtotal; // Add shipping costs here if needed

console.log(cartItems, "cartItems");
      const fetchCartItems = async () => {
        try {
          const token = sessionStorage.getItem("token");
          const res = await fetch(`${API_BASE}/cart/get`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (!res.ok) {
            throw new Error("Unauthorized or failed request");
          }

            const data = await res.json();
            console.log(data, 'data');
          setCartItems(data.items || []);
        } catch (err) {
          console.error("Failed to fetch cart items", err);
        }
    };

     useEffect(() => {
       fetchCartItems();
       fetchAddresses();
     }, []);
    
  const fetchAddresses = async () => {
        const token = sessionStorage.getItem("token");
        try {
            const res = await fetch(`${API_BASE}/address`, {
              
        headers: {
          Authorization: `Bearer ${token}`,
        },
          });
          const data = await res.json();
          setAddresses(data.addresses || []);
        } catch (err) {
          console.error("Failed to fetch addresses", err);
        }
      };

    const updateQuantity = (id, newQuantity) => {
        if (newQuantity === 0) {
            setCartItems(prev => prev.filter(item => item.id !== id));
        } else {
            setCartItems(prev => prev.map(item =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            ));
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSaveAddress = () => {
        if (formData.fullName && formData.address && formData.city && formData.state && formData.pincode && formData.mobile) {
            const newAddress = {
                id: Date.now(),
                ...formData
            };

            if (formData.isDefault) {
                // If this is default, unset other defaults
                setAddresses(prev => prev.map(addr => ({ ...addr, isDefault: false })));
            }

            setAddresses(prev => [...prev, newAddress]);
            setFormData({
                fullName: '',
                address: '',
                city: '',
                state: '',
                pincode: '',
                mobile: '',
                isDefault: false
            });
            setShowAddressModal(false);
        }
    };

    const handleAddressSelect = (addressId) => {
        setSelectedAddress(addressId);
    };

    console.log(cartItems, 'cartItemss');

    return (
      <div
        style={{
          backgroundColor: "#f5f5f0",
          minHeight: "100vh",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div className="container pt-4">
          <h1
            className="text-center mb-4"
            style={{ fontSize: "48px", fontWeight: "bold", color: "#333" }}
          >
            YOUR CART
          </h1>

          {/* Cart Items or Empty Cart Message */}
          {cartItems.length === 0 ? (
            <div className="text-center mb-5">
              <h4 style={{ color: "#666", marginBottom: "15px" }}>
                Your cart is empty
              </h4>
              <p style={{ color: "#888", marginBottom: "20px" }}>
                Add some delicious kulfi to get started!
              </p>
              <button
                className="btn btn-warning px-4 py-2"
                style={{ fontWeight: "bold", fontSize: "16px" }}
              >
                <Link
                  href="/products"
                  style={{ color: "#fff", textDecoration: "none" }}
                >
                  Shop Now
                </Link>
              </button>
            </div>
          ) : (
            <div className="mb-5">
              <div
                className="card"
                style={{
                  backgroundColor: "#e8e3d3",
                  border: "none",
                  borderRadius: "15px",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-4"
                    style={{ fontWeight: "bold", color: "#333" }}
                  >
                    Cart Items
                  </h5>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="row align-items-center mb-3 pb-3"
                      style={{ borderBottom: "1px solid #ddd" }}
                    >
                      <div className="col-md-2 text-center">
                        <div style={{ fontSize: "40px" }}>
                          {item.productId.imageUrl}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <h6 style={{ fontWeight: "bold", marginBottom: "5px" }}>
                          {item.productId.name}
                        </h6>
                        <p
                          style={{
                            color: "#666",
                            fontSize: "14px",
                            marginBottom: "0",
                          }}
                        >
                          {item.productId.flavor}
                        </p>
                      </div>
                      <div className="col-md-2">
                        <span style={{ fontWeight: "bold" }}>
                          ₹{item.productId.price}
                        </span>
                      </div>
                      <div className="col-md-2">
                        <div className="d-flex align-items-center">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.productId.quantity - 1
                              )
                            }
                            style={{
                              width: "30px",
                              height: "30px",
                              padding: "0",
                            }}
                          >
                            -
                          </button>
                          <span
                            className="mx-2"
                            style={{ minWidth: "20px", textAlign: "center" }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.productId.quantity + 1
                              )
                            }
                            style={{
                              width: "30px",
                              height: "30px",
                              padding: "0",
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="col-md-2 text-end">
                        <span style={{ fontWeight: "bold" }}>
                          ₹{item.productId.price * item.productId.quantity}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              {/* Order Summary */}
              <div
                className="card mb-4"
                style={{
                  backgroundColor: "#e8e3d3",
                  border: "none",
                  borderRadius: "15px",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-3"
                    style={{ fontWeight: "bold", color: "#333" }}
                  >
                    Order Summary
                  </h5>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Subtotal:</span>
                    <span style={{ fontWeight: "bold" }}>₹{subtotal}.00</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Shipping:</span>
                    <span style={{ fontWeight: "bold" }}>Free</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <span style={{ fontWeight: "bold" }}>Total:</span>
                    <span style={{ fontWeight: "bold" }}>₹{total}.00</span>
                  </div>
                </div>
              </div>

              {/* Billing & Shipping Address */}
              <div
                className="card mb-4"
                style={{
                  backgroundColor: "#e8e3d3",
                  border: "none",
                  borderRadius: "15px",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-3"
                    style={{ fontWeight: "bold", color: "#333" }}
                  >
                    Billing & Shipping Address
                  </h5>

                  {addresses.length === 0 ? (
                    <div>
                      <p style={{ color: "#666" }}>Loading addresses...</p>
                      <button
                        className="btn btn-warning"
                        onClick={() => setShowAddressModal(true)}
                        style={{ fontWeight: "bold" }}
                      >
                        + Add New Address
                      </button>
                    </div>
                  ) : (
                    <div>
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          className="mb-3 p-3"
                          style={{
                            backgroundColor: "#f5f5f0",
                            borderRadius: "10px",
                            border:
                              selectedAddress === address.id
                                ? "2px solid #FFC107"
                                : "1px solid #ddd",
                          }}
                        >
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="selectedAddress"
                              id={`address-${address.id}`}
                              onChange={() => handleAddressSelect(address.id)}
                              checked={selectedAddress === address.id}
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`address-${address.id}`}
                            >
                              <div>
                                <strong>{address.fullName}</strong>
                                {address.isDefault && (
                                  <span className="badge bg-success ms-2">
                                    Default
                                  </span>
                                )}
                              </div>
                              <div style={{ color: "#666", fontSize: "14px" }}>
                                {address.address}, {address.city},{" "}
                                {address.state} - {address.pincode}
                              </div>
                              <div style={{ color: "#666", fontSize: "14px" }}>
                                Mobile: {address.mobile}
                              </div>
                            </label>
                          </div>
                        </div>
                      ))}
                      <button
                        className="btn btn-warning mt-2"
                        onClick={() => setShowAddressModal(true)}
                        style={{ fontWeight: "bold" }}
                      >
                        + Add New Address
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Apply Coupon */}
              <div
                className="card mb-4"
                style={{
                  backgroundColor: "#e8e3d3",
                  border: "none",
                  borderRadius: "15px",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-3"
                    style={{ fontWeight: "bold", color: "#333" }}
                  >
                    Apply Coupon
                  </h5>
                  <div className="d-flex">
                    <input
                      type="text"
                      className="form-control me-2"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      style={{ border: "1px solid #ddd", borderRadius: "8px" }}
                    />
                    <button
                      className="btn btn-warning px-4"
                      style={{ fontWeight: "bold" }}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div
                className="card mb-4"
                style={{
                  backgroundColor: "#e8e3d3",
                  border: "none",
                  borderRadius: "15px",
                }}
              >
                <div className="card-body p-4">
                  <h5
                    className="card-title mb-3"
                    style={{ fontWeight: "bold", color: "#333" }}
                  >
                    Select Payment Method
                  </h5>

                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentMethod"
                      id="payOnline"
                      value="online"
                      checked={paymentMethod === "online"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="payOnline">
                      Pay Online (Razorpay)
                    </label>
                  </div>

                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentMethod"
                      id="payCOD"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label className="form-check-label" htmlFor="payCOD">
                      Cash on Delivery (COD)
                    </label>
                  </div>

                  <div className="form-check mb-4">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="agreeTerms"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="agreeTerms">
                      I agree to the{" "}
                      <a href="#" style={{ color: "#007bff" }}>
                        terms and conditions
                      </a>
                      .
                    </label>
                  </div>

                  <div className="text-center">
                    <button
                      className="btn btn-warning px-5 py-2"
                      style={{ fontWeight: "bold", fontSize: "16px" }}
                      disabled={
                        !agreeTerms ||
                        !selectedAddress ||
                        cartItems.length === 0
                      }
                    >
                      Proceed to Pay ₹{total}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add Address Modal */}
        {showAddressModal && (
          <div
            className="modal show d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content" style={{ borderRadius: "15px" }}>
                <div
                  className="modal-header"
                  style={{
                    backgroundColor: "#FFC107",
                    borderRadius: "15px 15px 0 0",
                  }}
                >
                  <h5 className="modal-title" style={{ fontWeight: "bold" }}>
                    Add New Address
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowAddressModal(false)}
                  ></button>
                </div>
                <div className="modal-body p-4">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Mobile *</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <textarea
                      className="form-control"
                      name="address"
                      rows="3"
                      value={formData.address}
                      onChange={handleInputChange}
                      style={{ borderRadius: "8px" }}
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">State *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Pincode *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        style={{ borderRadius: "8px" }}
                      />
                    </div>
                  </div>

                  <div className="form-check mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="isDefault"
                      id="saveAsDefault"
                      checked={formData.isDefault}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="saveAsDefault">
                      Save as default address
                    </label>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowAddressModal(false)}
                    style={{ borderRadius: "8px" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-warning"
                    onClick={handleSaveAddress}
                    style={{ borderRadius: "8px", fontWeight: "bold" }}
                  >
                    Save Address
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bootstrap CSS */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
          rel="stylesheet"
        />
      </div>
    );
};

export default KulfiCartPage;