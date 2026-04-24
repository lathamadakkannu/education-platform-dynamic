"use client";
import React, { useEffect, useState } from "react";
import AddToEventButton from "@/app/component/AddEvent/AddToEventButton";
import "./EventDetails.scss";

import Link from "next/link";


const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not available";


    const formatTime = (time) =>
      time
        ? new Date(`1970-01-01T${time}`)
            .toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
            .toLowerCase() // Convert "AM/PM" to "am/pm"
        : "Time not available";
    

const EventDetails = ({ eventData, errorMessage }) => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/event/getUpcomingEvents`
        );
        const data = await response.json();
        setUpcomingEvents(data);
      } catch (error) {
        console.error("Error fetching upcoming events:", error);
      }
    };

    fetchUpcomingEvents();
  }, []);

  if (errorMessage) {
    return <div className="error-message">{errorMessage}</div>;
  }

  const defaultImage = "/image/coures1.jpeg";

  return (
    <div className="event-details">
      <div className="event-details-container">
        <div className="event-details-contents">
          <div className="event-details-content1">
            <div className="event-details-content1-image">
              <img
                src={eventData.imageUrl || defaultImage}
                alt={eventData.title || "Event Image"}
              />
            </div>
            <div className="event-details-content1-texts">
              <div className="event-details-content1-head">
                <div className="event-details-title">
                  <h2>{eventData.title || "Event Title"}</h2>
                 
                </div>
                <div className="event-details-price">
                  <h2>
                    {eventData.isFree ? "Free" : `$${eventData.price || "N/A"}`}
                  </h2>
                  <AddToEventButton eventData={eventData} />
                </div>
              </div>
           

            
              <div className="eventDetailsContent">
              <p>
                    {eventData.shortDescription ||
                      "No short description available."}
                  </p>
                <div className="event-details-date">
                  <h2>Date & Time</h2>
                  <p>
                    {eventData.startDate === eventData.endDate
                      ? formatDate(eventData.startDate)
                      : `${formatDate(eventData.startDate)} - ${formatDate(
                          eventData.endDate
                        )}`}
                  </p>
                  <p>
                    {formatTime(eventData.startTime)} -{" "}
                    {formatTime(eventData.endTime)}
                  </p>
                </div>

                <div className="event-details-location">
                  <h2>Address</h2>
                  <p>
                    <strong>Location:</strong> {eventData.address || "N/A"},
                    <br />
                    {eventData.city || ""}, {eventData.state || ""},{" "}
                    {eventData.zipCode || ""}, {eventData.country || ""}
                  </p>
                </div>

                {eventData.contactEmail || eventData.contactPhone ? (
                  <div className="event-details-contact-details">
                    <h2>Contact Details</h2>
                    <p>
                      {eventData.contactEmail && (
                        <>
                          <strong>Email:</strong>{" "}
                          <a href={`mailto:${eventData.contactEmail}`}>
                            {eventData.contactEmail}
                          </a>
                          <br />
                        </>
                      )}
                      {eventData.contactPhone && (
                        <>
                          <strong>Phone:</strong>{" "}
                          <a href={`tel:${eventData.contactPhone}`}>
                            {eventData.contactPhone}
                          </a>
                        </>
                      )}
                    </p>
                  </div>
                ) : null}

                <div className="event-details-description">
                  <h2>Description</h2>
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        eventData.description || "No description available.",
                    }}
                  />
                </div>
              </div>
             
              
            </div>
          </div>
          <div className="eventDetailsUpcoming">
                <div className="event-details-upcoming">
                  <h2>Upcoming Events</h2>
                  <div className="upcoming-events-list">
                    {upcomingEvents.length > 0 ? (
                      upcomingEvents.map((event) => (
                        <div className="upcoming-event-item" key={event.id}>
                          <Link
                            key={event.id}
                            href={`/pages/Events/EventDetails/${event.id}`}
                            className="event-link"
                          >
                            <img src={event.imageUrl} alt={event.heading} />
                            <div className="event-data-list">
                              <h3>{event.heading}</h3>
                              <p>{event.shortDescription}</p>
                              <p>Date: {formatDate(event.startDate)}</p>
                            </div>
                          </Link>
                        </div>
                      ))
                    ) : (
                      <p>No upcoming events available.</p>
                    )}
                  </div>
                </div>
              </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
