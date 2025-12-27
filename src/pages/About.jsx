export default function About() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>About This Project</h1>

      <p style={{ color: "#374151" }}>
        This is a React Router (Data API) demo built around a simple character dataset.
        The goal is to navigate between pages smoothly, and load character details using a dynamic route.
      </p>

      <ul style={{ marginTop: 14, color: "#6b7280" }}>
        <li><b>NavLink</b> highlights the active page in the navbar.</li>
        <li><b>Outlet</b> renders the current page inside the shared layout.</li>
        <li><b>useParams</b> reads the character ID from the URL.</li>
        <li>A <b>404 page</b> handles unknown routes (and invalid character IDs).</li>
      </ul>
    </div>
  );
}
