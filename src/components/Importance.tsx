export default function Importance() {
  return (
    <div style={{ padding: "20px 40px", color: "white" }}>

      <h1 style={{ marginBottom: "20px", fontSize: "26px", fontWeight: "bold" }}>
        Why Smartphones Are Important
      </h1>

      <div style={{ display: "flex", gap: "30px" }}>

        <img
          src="/importance.jpg"
          style={{
            width: "350px",
            height: "auto",
            borderRadius: "6px",
            objectFit: "cover"
          }}
        />

        <p style={{ fontSize: "16px", lineHeight: "1.6", maxWidth: "700px" }}>
          Smartphones changed communication, navigation, social media, business,
          education, and everyday life. Their impact on society is unmatched
          among modern inventions.
        </p>

      </div>
    </div>
  );
}
