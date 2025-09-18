import React, { useState } from "react";

export default function PostGenerator() {
  const [characterName, setCharacterName] = useState("");
  const [instructions, setInstructions] = useState(""); // tes consignes
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<any>(null);

  // ✅ Forcer l’URL de ton backend (au lieu de configurer à la main)
  const apiUrl = "https://alkemia-api.vercel.app/api/generate-posts";

  const generatePosts = async () => {
    if (!characterName.trim()) {
      setError("Merci de saisir un nom de personnage !");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const payload: any = { characterName };
      if (instructions.trim()) {
        payload.instructions = instructions;
      }

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("Réponse API:", data); // debug
      setResult(data);

      if (!response.ok) {
        throw new Error(data.error || "Erreur API");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Alkemia Post Generator
      </h1>

      {/* Champ personnage */}
      <input
        type="text"
        placeholder="Nom du personnage"
        value={characterName}
        onChange={(e) => setCharacterName(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />

      {/* Champ consignes */}
      <input
        type="text"
        placeholder="Consignes supplémentaires (optionnel)"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        style={{
          padding: "10px",
          width: "400px",
          marginTop: "10px",
          marginBottom: "10px",
          display: "block",
        }}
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

      {error && <p style={{ color: "red", marginTop: "20px" }}>{error}</p>}

      {result && !result.error && (
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <h2>Contexte</h2>
          <p>{result.context}</p>

          <h2>Messages générés</h2>
          <ul>
            <li>
              <strong>Discord:</strong> {result.messages?.discord}
            </li>
            <li>
              <strong>Instagram:</strong> {result.messages?.instagram}
            </li>
            <li>
              <strong>TikTok:</strong> {result.messages?.tiktok}
            </li>
          </ul>
        </div>
      )}

      {result?.error && (
        <p style={{ color: "red" }}>
          Erreur API : {result.details || result.error}
        </p>
      )}
    </div>
  );
}
