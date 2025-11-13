import React, { useEffect, useState } from "react";

export default function App() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  // Fetch memes once
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(API_URL);
        const json = await res.json();
        setMemes(json.data.memes);
      } catch (err) {
        console.log("API Error:", err);
      }
    }
    load();
  }, [API_URL]);

  // Filter memes
  const filtered = memes.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      {/* Heading */}
      <h1 style={styles.title}>Meme Template Viewer</h1>

      {/* Centered Search Bar */}
      <input
        type="text"
        placeholder="Search memes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* Meme Grid */}
      <div style={styles.grid}>
        {filtered.map((meme) => (
          <div key={meme.id} style={styles.card} onClick={() => setSelected(meme)}>
            <img src={meme.url} alt={meme.name} style={styles.cardImage} />
            <p style={styles.cardName}>{meme.name}</p>
          </div>
        ))}
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <p style={{ marginTop: 20, color: "#6b7280" }}>No memes found.</p>
      )}

      {/* Modal (Simple & clean) */}
      {selected && (
        <div style={styles.modalBg} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>{selected.name}</h3>
            <img src={selected.url} alt={selected.name} style={styles.modalImage} />
            <button style={styles.closeBtn} onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}

    </div>
  );
}

/* ---------------------- STYLES ---------------------- */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f7fafc",
    padding: "20px",
    fontFamily: "Inter, system-ui, Arial",
    textAlign: "center",
  },

  title: {
    fontSize: "28px",
    marginBottom: "10px",
    fontWeight: "700"
  },

  search: {
    padding: "10px",
    width: "60%",
    maxWidth: "350px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    marginBottom: "30px",
    fontSize: "15px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "15px",
    marginTop: "20px",
    padding: "0 10px"
  },

  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "0.2s",
  },

  cardImage: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "6px",
    marginBottom: "8px"
  },

  cardName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1f2937",
    margin: 0,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    overflow: "hidden",
  },

  modalBg: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    width: "90%",
    maxWidth: "500px",
    textAlign: "center",
  },

  modalTitle: {
    marginBottom: "15px",
  },

  modalImage: {
    width: "100%",
    borderRadius: "10px",
  },

  closeBtn: {
    marginTop: "15px",
    padding: "8px 14px",
    background: "#2563eb",
    color: "#fff",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
};
