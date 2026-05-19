import AddFeedForm from "@/components/AddFeedForm";

export default function AdminPage() {
  return (
    <div className="stack">
      <section className="hero-card">
        <h2>Admin Panel</h2>
        <p>Use this page to create a new feed item and broadcast it to connected users.</p>
      </section>

      <AddFeedForm />
    </div>
  );
}
