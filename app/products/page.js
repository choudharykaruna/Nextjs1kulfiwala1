"use client";

import { useEffect, useState } from "react";
import Head from "next/head";
import "./products.css"; // keep your existing styles

const API_BASE_URL = "http://localhost:5000/api/products"; // Update as needed



export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [loading, setLoading] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  let token;
  useEffect(() => {
     token = sessionStorage.getItem("token");
    loadProducts();
  }, []);

  //   useEffect(() => {
  //     const handleScroll = () => {
  //       if (
  //         window.innerHeight + window.scrollY >=
  //           document.body.offsetHeight - 200 &&
  //         !loading
  //       ) {
  //         loadProducts();
  //       }
  //     };

  //     window.addEventListener("scroll", handleScroll);
  //     return () => window.removeEventListener("scroll", handleScroll);
  //   }, [loading]);

  const loadProducts = async () => {
    if (loading || allLoaded) return;
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}`);
      const data = await res.json();
      console.log(data, "data");

      if (res.ok) {
        if (data.length === 0) {
          setAllLoaded(true);
        } else {
          setProducts((prev) => [...prev, ...data]);
          setPage((prev) => prev + 1);
        }
      } else {
        console.error("Error fetching products:", data.message);
      }
    } catch (err) {
      console.error("Error loading products:", err.message);
    } finally {
      setLoading(false);
    }
    };
    
    const addToCart = async (productId) => {
        console.log('ff', productId);
      try {
        const res = await fetch("http://localhost:5000/api/cart/add-cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Include token if using auth:
              "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            productId,
            quantity: 1,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          alert("Product added to cart!");
        } else {
          alert(data.error || "Failed to add to cart.");
        }
      } catch (err) {
        console.error("Add to cart error:", err.message);
        alert("Something went wrong.");
      }
    };


  console.log(products, "products");

  return (
    <>
      <Head>
        <title>Our Products</title>
      </Head>

      <div className="product-page-container">
        <h3>My Products</h3>
        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="product-list" id="myproduct">
            {products.map((item, index) => (
              <div key={index} className="product-card">
                {item.imageUrl && (
                  <img
                    src={
                      item.imageUrl.startsWith("http")
                        ? item.imageUrl
                        : `http://localhost:5000${item.imageUrl}`
                    }
                    alt={item.name}
                    className="product-image"
                  />
                )}
                <h5>{item.name}</h5>
                <p>Price: ₹{item.price}</p>
                <p>{item.description}</p>
                <div style={{ display: "flex", flex: 1 }}>
                  <div
                    onClick={() => {
                      addToCart(item._id);
                    }}
                    style={{
                      height: "40px",
                      backgroundColor: "orange",
                      flex: 1,
                      alignItems: "center",
                      justifyContent: "center",
                      display: "flex",
                      cursor: "pointer",
                    }}
                  >
                    <p
                      style={{
                        marginTop: "10px",
                      }}
                    >
                      Add to cart +
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {loading && <p>Loading more products...</p>}
        {allLoaded && <p>No more products to show.</p>}
      </div>
    </>
  );
}
