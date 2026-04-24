import './Event.scss';

 
export const metadata = {
  title: "All Events",
  description: "Explore all the exciting events happening near you.",
};

 
export default async function EventsPage() {
  let events = [];
  let errorMessage = null;

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/event/getAll`, {
      cache: "no-store",   
    });

    if (!response.ok) {
      throw new Error("Failed to fetch events data");
    }

    events = await response.json();
  } catch (error) {
    console.error("Error fetching events data:", error);
    errorMessage = "Failed to load events. Please try again later.";
  }

  const truncateDescription = (description, maxLength = 50) => {
    return description.length > maxLength ? description.slice(0, maxLength) + '...' : description;
  };

  // If there is an error, display the error message
  if (errorMessage) {
    return (
      <div>
        <h1>{errorMessage}</h1>
      </div>
    );
  }

  // Render events when data is available
  return (
    <>
      <div className="events">
        <div className="events-container">
          <div className="events-head">
            <h1>Upcoming Events</h1>
          </div>
          <div className="events-contents">
            <div className="events-cards">
              {events.map((event) => (
                <div className="events-card1" key={event.id}>
                  <div className="events-card1-image">
                    <img src={event.imageUrl} alt={event.title} />
                  </div>
                  <div className="events-card1-text">
                    <a href={`/pages/Events/EventDetails/${event.id}`}>
                      <h2>{event.title}</h2>
                      <p>{truncateDescription(event.shortDescription, 50)}</p>
                      <p>{event.city}, {event.state}</p>
                      <p>{new Date(event.startDate).toLocaleDateString()}</p>
                      <p>{event?.isFree ? `$${event?.price}` : "Free"}</p>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
