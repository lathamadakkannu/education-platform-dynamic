"use client";

import React, { useEffect, useState } from 'react';
import Loading from '@/app/pages/Loading/page';
import { getEventRegistrationsByUserId } from '@/app/services/api';
import { useSelector } from 'react-redux';
import './RegisteredEvent.scss';

const RegisteredEvent = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 const user = useSelector((state) => state.auth?.user || null);
  const userId = user?.id || null;
  console.log("User Id",userId);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const registeredEvents = await getEventRegistrationsByUserId(userId);
        setEvents(registeredEvents);
      } catch (err) {
        setError('Failed to fetch registered events.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [userId]);

  const formatDate = (dateStr) => {
    return dateStr
      ? new Intl.DateTimeFormat('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date(dateStr))
      : 'Date not available';
  };
  
  const truncateDescription = (description, length) => {
    if (description.length > length) {
      return description.slice(0, length) + '...';
    }
    return description;
  };

  if (loading) {
    return <div><Loading /></div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="events-register">
      <div className="events-register-container">
        <div className="events-register-head">
          <h2>Your Registered Events</h2>
        </div>
        <div className="events-register-contents">
          <div className="events-register-cards">
            {events.length === 0 ? (
              <p>No registered events found.</p>
            ) : (
              events.map((event) => (
                <div className="events-register-card" key={event.id}>
                  <div className="events-register-card-image">
                    <img src={event.imageUrl} alt={event.title} />
                  </div>
                  <div className="events-register-card-details">
                    <h2>{event.title}</h2>
                    <p>{truncateDescription(event.shortDescription, 70)}</p>
                    <p><strong>Location:</strong> {event.city}, {event.state}</p>
                    <p><strong>Date:</strong> {formatDate(event.startDate)}</p>
                    <p><strong>Price:</strong> {event.isFree ? 'Free' : `$${event.price}`}</p>
                    <a href={`/pages/Events/EventDetails/${event.id}`} className="btn btn-primary">View Details</a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisteredEvent;
