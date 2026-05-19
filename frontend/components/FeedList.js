"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { getSocket } from "@/lib/socket";
import FeedCard from "./FeedCard";

export default function FeedList() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [liveMessage, setLiveMessage] = useState("");

  useEffect(() => {
    const socket = getSocket();

    async function fetchFeeds() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/feed");
        setFeeds(response.data.data);
      } catch (requestError) {
        setError(
          requestError.response?.data?.message ||
            "Unable to load feeds right now. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    function handleFeedCreated(newFeed) {
      setFeeds((currentFeeds) => {
        const alreadyExists = currentFeeds.some((feed) => feed._id === newFeed._id);

        if (alreadyExists) {
          return currentFeeds;
        }

        return [newFeed, ...currentFeeds];
      });

      setLiveMessage(`New coaching update received: ${newFeed.title}`);
    }

    fetchFeeds();

    // Remove the old handler before adding a new one in development re-renders.
    socket.off("feed:created", handleFeedCreated);
    socket.on("feed:created", handleFeedCreated);

    return () => {
      socket.off("feed:created", handleFeedCreated);
    };
  }, []);

  if (loading) {
    return <div className="status">Loading feeds...</div>;
  }

  if (error) {
    return <div className="status error">{error}</div>;
  }

  return (
    <div className="stack">
      {liveMessage ? <div className="status success">{liveMessage}</div> : null}

      {feeds.length === 0 ? (
        <div className="status">No feeds yet. Add the first coaching update from the admin page.</div>
      ) : (
        <section className="feed-grid">
          {feeds.map((feed) => (
            <FeedCard key={feed._id} feed={feed} />
          ))}
        </section>
      )}
    </div>
  );
}
