import { Link } from "react-router-dom";
import { characters } from "../data";

export default function Characters() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Characters</h1>

      <div style={{ display: "grid", gap: 12 }}>
        {characters.map((c) => (
          <Link
            key={c.id}
            to={`/characters/${c.id}`}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 14,
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              textDecoration: "none",
              background: "#fafafa",
            }}
          >
            <div style={{ fontWeight: 700 }}>{c.name}</div>
            <div style={{ fontSize: 14, color: "#6b7280" }}>{c.role}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
