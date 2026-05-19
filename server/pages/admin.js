import { useState } from "react";
import API from "../services/api";

export default function Admin() {

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitFeed = async () => {

    try {

      setLoading(true);

      await API.post("/feed", {
        message,
      });

      setMessage("");

    } catch (error) {

      alert("Failed to post feed");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div style={{ padding: 20 }}>

      <h1>Admin Page</h1>

      <textarea
        rows={4}
        cols={40}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button
        onClick={submitFeed}
        disabled={loading}
      >
        {loading ? "Posting..." : "Add Feed"}
      </button>

    </div>
  );
}