"use client";
import React, { useState } from "react";
import axios from "axios";
import { RiShoppingCartLine } from "react-icons/ri";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { API_URL } from '../../services/api'

const AddToCartButton = ({ courseId }) => {
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  //const [message, setMessage] = useState("");

  const isAuthenticated = useSelector(state => state.auth?.isAuthenticated);
  const user = useSelector(state => state.auth?.user || null);

  const userId = user?.id || null; 

  // console.log("Message:", message);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      //alert("Please log in to add courses to the cart.");
      router.push("/component/SignIn"); 
      return;
    }

    setIsAdding(true);
    //alert(""); 

    const requestBody = {
      id: 0,
      courseId,
      userId,
      activeStatus: true,
    };

    try {
      const response = await axios.post(`${API_URL}/api/public/cart/add`, requestBody, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        alert("Course successfully added to cart!");
        router.push("/pages/Cart");
      } else {
       alert("Failed to add course to cart. Please try again.");
      }
    } catch (error) {
      console.error("Error adding course to cart:", error);
      alert("An error occurred while adding the course to cart.");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <>
      <button
        onClick={handleAddToCart}
        disabled={isAdding}
        style={{
          padding: "10px",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          backgroundColor: "#5751e1",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        <RiShoppingCartLine />
        {isAdding ? "Adding..." : "Add to Cart"}
      </button>
      
      {/* {message && <p style={{ marginTop: "10px", color: "red" }}>{message}</p>} */}
    </>
  );
};

export default AddToCartButton;
