export default function FeedCard({ feed }) {
  return (
    <article className="feed-card">
      <div className="meta-row">
        <span>Coach: {feed.coachName}</span>
        <span>{new Date(feed.createdAt).toLocaleString()}</span>
      </div>
      <h3>{feed.title}</h3>
      <p>{feed.message}</p>
    </article>
  );
}
