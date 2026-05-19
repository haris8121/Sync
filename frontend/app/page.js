import FeedList from "@/components/FeedList";

export default function HomePage() {
  return (
    <div className="stack">
      <section className="hero-card">
        <h2>Live Coaching Feed</h2>
        <p>
          This page loads existing coaching updates from the backend and receives new ones in
          realtime through Socket.IO, without refreshing the page.
        </p>
      </section>

      <FeedList />
    </div>
  );
}
