import React, { useState } from "react";

export default function AlkemiaPostGenerator() {
  const [figurineName, setFigurineName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [characterContext, setCharacterContext] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [generatedPosts, setGeneratedPosts] = useState<any>(null);
  const [error, setError] = useState("");

  // ✅ Fonction qui interroge ton backend sur Vercel
  const searchCharacterInfo = async (characterName: string) => {
    setIsSearching(true);
    setError("");

    try {
      const response = await fetch(
        "https://alkemia-api.vercel.app/api/generate-posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ characterName, instructions }),
        }
      );

      const data = await response.json();
      console.log("Réponse API:", data);

      if (data.error) {
        throw new Error(data.details || data.error);
      }

      setCharacterContext(data.context || "");
      setIsSearching(false);
      return data;
    } catch (err: any) {
      console.error("Erreur API:", err);
      setError(err.message || "Impossible de contacter l’API.");
      setIsSearching(false);
      return {
        context: "Erreur lors de la récupération depuis l'API",
        messages: {
          discord: "❌ Impossible de générer le message.",
          instagram: "❌ Impossible de générer le message.",
          tiktok: "❌ Impossible de générer le message.",
        },
      };
    }
  };

  // ✅ Génère les posts en appelant l’API
  const generateAllPosts = async () => {
    if (!figurineName.trim()) return;
    const characterData = await searchCharacterInfo(figurineName);
    setGeneratedPosts(characterData.messages);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        🧙‍♂️ Alkemia Post Generator
      </h1>

      {/* Nom de la figurine */}
      <input
        type="text"
        placeholder="Nom du personnage / figurine"
        value={figurineName}
        onChange={(e) => setFigurineName(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
          marginBottom: "10px",
        }}
      />

      {/* Consignes personnalisées */}
      <input
        type="text"
        placeholder="Consignes supplémentaires (optionnel)"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        style={{
          padding: "10px",
          width: "400px",
          marginBottom: "10px",
          display: "block",
        }}
      />

      {/* Bouton de génération */}
      <button
        onClick={generateAllPosts}
        disabled={isSearching}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4f46e5",
          color: "white",
          border: "none",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        {isSearching ? "Analyse en cours..." : "Analyser & Générer"}
      </button>

      {/* Gestion des erreurs */}
      {error && <p style={{ color: "red" }}>⚠️ {error}</p>}

      {/* Contexte du personnage */}
      {characterContext && (
        <div style={{ marginTop: "20px" }}>
          <h2>📖 Contexte</h2>
          <p>{characterContext}</p>
        </div>
      )}

      {/* Résultats générés */}
      {generatedPosts && (
        <div style={{ marginTop: "20px" }}>
          <h2>📣 Messages générés</h2>
          <div
            style={{
              marginTop: "10px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          >
            <h3>💬 Discord</h3>
            <p>{generatedPosts.discord}</p>
          </div>
          <div
            style={{
              marginTop: "10px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          >
            <h3>📸 Instagram</h3>
            <p>{generatedPosts.instagram}</p>
          </div>
          <div
            style={{
              marginTop: "10px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          >
            <h3>🎵 TikTok</h3>
            <p>{generatedPosts.tiktok}</p>
          </div>
        </div>
      )}
    </div>
  );
}
