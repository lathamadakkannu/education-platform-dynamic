"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { MdDeleteOutline } from "react-icons/md";
import { useRouter } from "next/navigation";
import "./Cart.scss";
import {
  deleteCartItem,
  getFilteredCart,
  addPayment,
  addCoursePurchase,
} from "@/app/services/api";
import Loading from "../Loading/page";
import { sassNull } from "sass";

const Cart = () => {
  const router = useRouter();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const userId = useSelector((state) => state.auth.user?.id);
   console.log(userId);

  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsHydrated(true);

    if (!isAuthenticated) {
      router.push("/component/SignIn");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (!userId) return;
  
    const fetchCart = async () => {
      try {
        console.log(userId);
        setLoading(true);
        const items = await getFilteredCart(userId);
     
        setCartItems(Array.isArray(items) ? items : []); 
    
        console.log(Array.isArray(items) ? items : []);
        setLoading(false);

      } catch (err) {
        setError("Failed to fetch cart items.");
    setLoading(false);

      }
    };
  
    fetchCart();
  }, [userId]);
  


  const handleDelete = async (id) => {
    setLoading(true);

    try {
      await deleteCartItem(id);

      setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
      setLoading(false);
    
    } catch (err) {
      console.error("Failed to delete cart item:", err);
      setError("Failed to delete cart item.");
    setLoading(false);

    }
  };

  const total = Array.isArray(cartItems)
  ? cartItems.reduce((acc, item) => acc + (item.price || 0), 0)
  : 0;

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setLoading(true);
    try {
      const paymentResponse = await addPayment({
        id: 0,
        transactionNo: `TXN-${Date.now()}`,
        paymentMethod: "Online",
        paymentEnum: "USER_PAY_FOR_SUPERADMIN",
        paymentStatusId: 2,
        amount: total
      });

      console.log("Payment Response:", paymentResponse);

      if (!paymentResponse || !paymentResponse.id) {
        throw new Error("Payment failed or invalid response.");
      }

      const paymentId = paymentResponse.id;
      
      for (const item of cartItems) {
        try {
          const purchaseResponse = await addCoursePurchase({
            id: 0,
            userId: userId,
            courseId: item.courseId,
            amount: item.price,
            purchaseDate: new Date().toISOString(),
            paymentId: paymentId,
          });
          console.log("Purchase Response:", purchaseResponse);
        } catch (error) {
          console.error("Course Purchase Failed:", error);
        }
      }

      for (const item of cartItems) {
        try {
          console.log("Deleting cart item:", item.id);
          await deleteCartItem(item.id);
          console.log("Deleted cart item:", item.id);
        } catch (error) {
          console.error("Failed to delete cart item:", item.id, error);
        }
      }

      alert("Checkout successful!");
      setCartItems([]);
      router.push("/"); 
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Failed to complete the checkout. Please try again.");
    } finally {
      setLoading(false);
    }
};



  if (loading) return <div><Loading /></div>;

  if (!isHydrated) return <div><Loading /></div>;
  if (error) return <p className="error">{error}</p>;

 
  
  return (
    <div className="cart">
      <div className="cart-container">
        <div className="cart-container-head">
          <h1>Cart</h1>
        </div>
        <div className="cart-container-content">
          <div className="cart-container-lists">
            <div className="cart-lists-head">
              <div className="cart-lists-title">
                <h3>Courses</h3>
              </div>
              <div className="cart-lists-price">
                <h3>Price</h3>
              </div>
              <div className="cart-lists-icon">
                <h3>Delete</h3>
              </div>
            </div>
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div className="cart-lists" key={item.id}>
                  <div className="cart-lists-title">
                    <div className="cart-course-card">
                      <div className="cart-course-card-img">
                        <img src={item.thumbnailImgUrl} alt={item.title} />
                      </div>
                      <div className="cart-course-card-text">
                        <h3>{item.title}</h3>
                        <p>{item.shortDescription} </p>
                      </div>
                    </div>
                  </div>
                  <div className="cart-lists-price">
                    <h3>₹ {item.price}</h3>
                  </div>
                  <div className="cart-lists-icon">
                    <h3>
                    <MdDeleteOutline
                        onClick={() => handleDelete(item.id)}
                        className="delete-icon"
                      />
                    </h3>
                  </div>
                </div>
              ))
            ) : (
              <p className="empty-cart">Your cart is empty.</p>
            )}
            <div className="cart-lists">
              <div className="cart-lists-total">
                <h3>Total</h3>
              </div>
              <div className="cart-lists-price">
                <h3>₹ {total}</h3>
              </div>
              <div className="cart-lists-icon"></div>
            </div>
            <div className="cart-lists b-none">
              <div className="cart-lists-total"></div>
              {cartItems.length > 0 ? (
              <div className="cart-lists-price">
                  <button
                  className="btn"
                  onClick={handleCheckout}
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
              ):(    
                <> </>
              )}

              {/* <div className="cart-lists-icon"></div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
