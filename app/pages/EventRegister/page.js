"use client";
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from "next/navigation";
import { addPayment, registerForEvent } from "@/app/services/api";
import "./EventRegister.scss";
import Loading from '../Loading/page';


// Your component code here


const EventRegister = () => {
  const router = useRouter();
  const eventData = useSelector(state => state.event);
  const userId = useSelector((state) => state.auth.user?.id);

  const [registrationData, setRegistrationData] = useState({
    id: 0,
    eventId: 0,
    userId: userId,
    paymentId: null,
    registrationDate: new Date().toISOString(),
    activeStatus: true,
  });

  useEffect(() => {
    if (eventData) {
      setRegistrationData((prevData) => ({
        ...prevData,
        eventId: parseInt(eventData.id),
        userId: userId,
      }));
    }
  }, [eventData, userId]);

  if (!eventData) {
    return <div><Loading /></div>;
  }

  const handleSubmit = async () => {
    try {
      let paymentResponse;

      if (eventData.isFree) {
        // For free events, create a payment record
        paymentResponse = await addPayment({
          id: 0,
          transactionNo: `TXN-${Date.now()}`,
          paymentMethod: "Online",
          paymentEnum: "USER_PAY_FOR_EVENT",
          paymentStatusId: 2,
          amount: eventData.price,
        });

        const updatedRegistrationData = {
          ...registrationData,
          paymentId: paymentResponse.id,
        };

        const result = await registerForEvent(updatedRegistrationData);

        if (result.error) {
          console.error("Error during registration:", result.error);
        } else {
          alert("Registration successful");
          router.push("/");
        }
      } else {
        const result = await registerForEvent(registrationData);

        if (result.error) {
          console.error("Error during registration:", result.error);
        } else {
          alert("Registration successful");
          router.push("/");
        }
      }
    } catch (error) {
      console.error("Error in handleSubmit:", error);
    }
  };

  return (
    <div className="event-register">
      <div className="event-register-container">
        <div className="event-register-left">
          <h2>Register for Event</h2>

          <div className="input-group">
            <label>Event Name</label>
            <input type="text" value={eventData.title} readOnly />
          </div>

          <div className="input-group">
            <label>Event Description</label>
            <input type="text" value={eventData.shortDescription} readOnly />
          </div>

          <div className="input-group">
            <label>Event Date</label>
            <input
              type="text"
              value={`${new Date(eventData.startDate).toLocaleDateString()} - ${new Date(eventData.endDate).toLocaleDateString()}`}
              readOnly
            />
          </div>

          <div className="input-group">
            <label>Event Time</label>
            <input
              type="text"
              value={`${eventData.startTime} - ${eventData.endTime}`}
              readOnly
            />
          </div>

          <div className="input-group">
            <label>Event Price</label>
            <input
              type="text"
              value={eventData.isFree ? `Free` : `$${eventData.price}`}
              readOnly
            />
          </div>
        </div>

        <div className="event-register-right">
          <div className="payment-summary">
            <h3>Payment Summary</h3>
            <div className="payment-details">
              <p>Event Price: ${eventData.price}</p>
              <p>
                {eventData.isFree ? (
                  <span>Event is free</span>
                ) : (
                  <span>Price: ${eventData.price}</span>
                )}
              </p>
            </div>
          </div>

          <button onClick={handleSubmit} className="btn">
            {eventData.isFree ? "Register and Pay" : "Register for Free"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventRegister;
