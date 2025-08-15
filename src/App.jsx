import { useState } from "react";
import "./App.css";

function App() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const callApi = async () => {
    try {
      setLoading(true);
      setOutput("");

      console.log("api_url: ", import.meta.env.VITE_API_URL);
      const res = await fetch(import.meta.env.VITE_API_URL); // replace with your API URL
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2)); // pretty print JSON
    } catch (err) {
      setOutput(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>API Caller</h1>
      <button onClick={callApi} disabled={loading}>
        {loading ? "Loading..." : "Call API"}
      </button>

      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          backgroundColor: "#f9f9f9",
          whiteSpace: "pre-wrap",
        }}
      >
        {output || "Response will appear here..."}
      </div>
    </div>
  );
}

export default App;
