import { useState } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePPT = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/generate",
        { prompt },
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "presentation.pptx";
      a.click();
    } catch (error) {
      console.error("Error generating PPT:", error);
      alert("Error generating PowerPoint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🧠 AI PowerPoint Generator</h2>
      <textarea
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your topic here..."
        style={{ width: "100%", padding: "1rem", fontSize: "1rem" }}
      />
      <br />
      <button
        onClick={generatePPT}
        disabled={loading || !prompt}
        style={{
          marginTop: "1rem",
          padding: "0.75rem 1.5rem",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate PowerPoint"}
      </button>
    </div>
  );
}

export default App;
