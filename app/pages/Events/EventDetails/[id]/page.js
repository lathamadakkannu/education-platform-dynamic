import EventDetails from "./EventDetails";

// Fetch all events for static params generation
export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/event/getAll`);
    const data = await res.json();

    // Ensure that the events data is available and is an array
    if (!data || !Array.isArray(data.events)) {
      console.error("Expected an array of events, but got:", data.events);
      return []; // Fallback to an empty array
    }

    // Map event ids to generate paths for static generation
    return data.events.map((event) => ({
      id: event.id.toString(), // Convert event id to string
    }));
  } catch (error) {
    console.error("Error fetching event data for static params:", error);
    return []; // Return an empty array in case of error
  }
}

// Generate metadata dynamically
export async function generateMetadata({ params }) {
  const { id } = params;

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/event/getOne/${id}`);

    // Handle failed fetch attempts gracefully
    if (!response.ok) throw new Error("Failed to fetch metadata");

    const eventData = await response.json();
    console.log("Fetched event data:", eventData);

    return {
      title: eventData.title || "Event Details",
      description: eventData.shortDescription || eventData.description || "No description available.",
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Event Not Found",
      description: "The event you are looking for does not exist or an error occurred.",
    };
  }
}

// Fetch event data on the server side
export default async function EventPage({ params }) {
  const { id } = params;
  let eventData = null;
  let errorMessage = null;

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/event/getOne/${id}`);

 
    if (!response.ok) throw new Error("Failed to load event data");

    eventData = await response.json();
  } catch (error) {
    console.error("Error fetching event data:", error);
    errorMessage = "Failed to load event data. Please try again later.";
  }

  return (
    <>
      <EventDetails eventData={eventData} errorMessage={errorMessage} />
    </>
  );
}
