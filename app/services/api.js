import axios from "axios";

// Ensure that the API URL is coming from environment variables or fallback to a default value.
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({
  baseURL: API_URL,  // Correctly use the base URL from the environment variables
  headers: {
    "Content-Type": "application/json",
  },
});

// Error handler function
const handleApiError = (error) => {
  if (error.response) {
    console.error('API Response Error:', error.response);  // Adjusted to log error.response
    return { error: error.response.data || 'An error occurred while fetching data.' };
  } else if (error.request) {
    console.error('API Request Error:', error.request);
    return { error: 'No response from the server. Please try again later.' };
  } else {
    console.error('Error:', error.message);
    return { error: error.message };
  }
};

// Fetch data for HomePageSection1 by ID
export const fetchDataHomeById = async (id) => {
  try {
    const response = await api.get(`/api/public/homePageSection1/getOne/${id}`);
    return response.data;  // Return the data directly
  } catch (error) {
    return handleApiError(error);  // Handle the error properly
  }
};

// Fetch data for HomePageSection2 (Card data) by ID
export const fetchCardDataById = async (id) => {
  try {
    const response = await api.get(`/api/public/homePageSection2/getOne/${id}`);
    return response.data;  // Return the data directly
  } catch (error) {
    return handleApiError(error);  // Handle the error properly
  }
};

// Fetch Categories
export const fetchCategories = async () => {
  try {
    const response = await api.get("/api/public/categories/getAll");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return handleApiError(error);  // Handle the error properly
  }
};

// Fetch Course Levels
export const fetchCourseLevels = async () => {
  try {
    const response = await api.get("/api/public/courseLevel/getAll");
    return response.data;
  } catch (error) {
    console.error("Error fetching course levels:", error);
    return handleApiError(error);  // Handle the error properly
  }
};

// Fetch Courses
export const fetchCourses = async () => {
  try {
    const response = await api.get("/api/public/course/getAll");
    return response.data;
  } catch (error) {
    console.error("Error fetching courses:", error);
    return handleApiError(error);  // Handle the error properly
  }
};


// Function to fetch filtered courses
export const fetchFilteredCourses = async (filters) => {
  try {
    const response = await api.get("/api/public/course/filter", {
      params: {
        courseLevelIds: filters.courseLevelIds,
        languages: filters.languages,
        categoryIds: filters.categoryIds,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching filtered courses:", error);
    return handleApiError(error);  // Assuming handleApiError is defined to handle errors
  }
};


export const getFilteredCart = async (userId) => {
  try {
    const response = await api.get("/api/public/cart/filter", {
      params: { userId }, // Pass userId as a query parameter
    });
    return response.data; // Return the cart data from the response
  } catch (error) {
    console.error("Error fetching cart items:", error);
    throw error;
  }
};
export const deleteCartItem = async (id) => {
  const response = await api.delete(`/api/public/cart/delete/${id}`);
  return response.data;
};

// Function to add a course purchase
export const addCoursePurchase = async (purchaseData) => {
  console.log(purchaseData);
  
  try {
    const response = await api.post("/api/public/coursePurchase/add", purchaseData);
    console.log(response.data);
   
    return response.data; 
 
  } catch (error) {
    console.error("Error adding course purchase:", error);
    throw error; // Optionally propagate the error for further handling
  }
};

export const hasUserPurchasedCourse = async (courseId, userId) => {
  try {
    const response = await api.get(
      `/api/public/coursePurchase/hasPurchased/${courseId}/${userId}`
    );
    console.log(response.data);
    
    return response.data; // Returns true or false based on whether the course is purchased
  } catch (error) {
    console.error("Error checking if course is purchased:", error);
    throw error; // Optionally, you can throw an error to be handled by the caller
  }
};

// Add Payment
export const addPayment = async (paymentData) => {
  console.log("Payment Data:", paymentData);
  
  try {
    const response = await api.post("/api/public/payment/add", paymentData);
    console.log("Payment Response:", response.data);
    return response.data; // Return the payment response (e.g., payment ID, transaction details)
  } catch (error) {
    //console.error("Failed to add payment:", error);
    console.error("Failed to add payment:", error.response?.data || error.message);
    throw error;
  }
};

// Handle event registration (new function)
export const registerForEvent = async (registrationData) => {
  try {
    const response = await api.post("/api/public/eventRegistration/add", registrationData);
    return response.data;  // Return response data (successful registration)
  } catch (error) {
    return handleApiError(error);  // Handle any errors in event registration
  }
};

export const getCoursesByUserId = async (userId) => {
  try {
    const response = await api.get(`/api/public/coursePurchase/getByUserId/${userId}`);
    console.log(response.data);

    return response.data; // Returns the list of courses purchased by the user
  } catch (error) {
    console.error("Error fetching courses by user ID:", error);
    throw error; // Optionally, re-throw the error to handle it in the calling code
  }
};
export const getEventRegistrationsByUserId = async (userId) => {
  try {
    const response = await api.get(`/api/public/eventRegistration/getByEventUserId?userId=${userId}`);
    console.log(response.data);

    return response.data; // Returns the list of events registered by the user
  } catch (error) {
    console.error("Error fetching event registrations by user ID:", error);
    throw error; // Optionally re-throw the error
  }
};
export const getEventDataByEventId = async (eventId) => {
  if (!eventId) {
    console.error("Error: eventId is required but not provided.");
    throw new Error("Invalid eventId: eventId is required");
  }

  try {
    const response = await api.get(`/api/public/event/getOne/${eventId}`);
    if (response.status !== 200) {
      console.error(
        `Error: Unexpected response status ${response.status} for eventId: ${eventId}`
      );
      throw new Error(`Failed to fetch event data: ${response.statusText}`);
    }

    return response.data;
  } catch (error) {
    console.error(`Error fetching event data for eventId: ${eventId}`, error);
    throw error; // Optionally re-throw for higher-level error handling
  }
};
