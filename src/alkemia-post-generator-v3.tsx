import React, { useState } from "react";

export default function PostGenerator() {
  const [characterName, setCharacterName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  // ✅ Utilise directement ton backend déployé
  const [apiUrl] = useState(
    localStorage.getItem("apiUrl") ||
      "https://alkemia-api.vercel.app/api/generate-posts"
  );

  const generatePosts = async () => {
    if (!characterName.trim()) {
      setError("Merci de saisir un nom de personnage !");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ characterName }),
      });

      if (!response.ok) {
        throw new Error("Erreur API");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Alkemia Post Generator</h1>

      <input
        type="text"
        placeholder="Nom du personnage"
        value={characterName}
        onChange={(e) => setCharacterName(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />

      <button
        onClick={generatePosts}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4f46e5",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "Génération..." : "Générer"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <h2>Contexte</h2>
          <p>{result.context}</p>

          <h2>Messages</h2>
          <p>
            <strong>Discord:</strong> {result.messages.discord}
          </p>
          <p>
            <strong>Instagram:</strong> {result.messages.instagram}
          </p>
          <p>
            <
