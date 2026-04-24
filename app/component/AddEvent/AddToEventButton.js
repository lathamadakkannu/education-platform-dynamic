"use client"; 
import { useRouter } from "next/navigation"; // Correct import
import { useDispatch, useSelector } from "react-redux";
import { RiShoppingCartLine } from "react-icons/ri";
import { setEventData } from "@/app/redux/slice/eventSlice";

const AddToEventButton = ({ eventData }) => {
  const router = useRouter();
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);
  console.log(eventData);
  const dispatch = useDispatch();


const handleAddToCart = async () => {
    if (isAuthenticated === false) {
      router.push("/component/SignIn");
    } else if (eventData) {
      console.log("Navigating with eventData:", eventData);
      // Optionally, dispatch eventData to Redux here if not already done
      dispatch(setEventData(eventData)); // Assuming you have a setEventData action in Redux
      router.push("/pages/EventRegister");
    }
  };
  
  
  return (
    <button
      onClick={handleAddToCart}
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
      <RiShoppingCartLine /> Register Now
    </button>
  );
};

export default AddToEventButton;
