import { useParams, Link } from "react-router-dom";
import { characters } from "../data";

export default function CharacterDetails() {
  const { id } = useParams();
  const numericId = Number(id);

  const character = characters.find((c) => c.id === numericId);

  if (!character) {
    return (
      <div>
        <h2>Character not found</h2>
        <Link to="/characters">Back to Characters</Link>
      </div>
    );
  }

  const isDark = character.side === "Dark";

  return (
    <div>
      <Link to="/characters" style={{ textDecoration: "none", color: "#2563eb" }}>
        ← Back to Characters
      </Link>

      <div
        style={{
          marginTop: 16,
          padding: 18,
          borderRadius: 16,
          border: "1px solid #e5e7eb",
          background: "linear-gradient(180deg, #ffffff, #fafafa)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              background: isDark ? "#ef4444" : "#3b82f6",
              display: "grid",
              placeItems: "center",
              color: "white",
              fontWeight: 800,
            }}
          >
            {character.name[0]}
          </div>

          <div>
            <h1 style={{ margin: 0 }}>{character.name}</h1>
            <div style={{ color: "#6b7280", marginTop: 2 }}>{character.role}</div>
          </div>
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span
            style={{
              padding: "6px 10px",
              borderRadius: 999,
              background: isDark ? "#fee2e2" : "#dbeafe",
              color: isDark ? "#b91c1c" : "#1d4ed8",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            Side: {character.side}
          </span>
        </div>
      </div>
    </div>
  );
}
