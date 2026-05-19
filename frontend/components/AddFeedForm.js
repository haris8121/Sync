"use client";

import { useState } from "react";
import api from "@/lib/api";

const initialForm = {
  title: "",
  coachName: "",
  message: "",
};

export default function AddFeedForm() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccessMessage("");

      await api.post("/feed", formData);

      setSuccessMessage("Feed added successfully. Connected users will see it instantly.");
      setFormData(initialForm);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to save the feed right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <div>
        <h2>Add New Feed</h2>
        <p>Create a coaching update and send it to every connected user in realtime.</p>
      </div>

      <input
        name="title"
        placeholder="Feed title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        name="coachName"
        placeholder="Coach name"
        value={formData.coachName}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Write the coaching message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button className="button" type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add Feed"}
      </button>

      {error ? <div className="status error">{error}</div> : null}
      {successMessage ? <div className="status success">{successMessage}</div> : null}
    </form>
  );
}
