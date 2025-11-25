export default function Home() {

  function yearsSince(year: number): number {
    return new Date().getFullYear() - year;
  }

  return (
    <div style={{ padding: "20px 40px", color: "white" }}>

      <h1 style={{ marginBottom: "20px", fontSize: "26px", fontWeight: "bold" }}>
        The Smartphone
      </h1>

      <div style={{ display: "flex", gap: "30px" }}>

        <img
          src="/smartphone.jpg"
          style={{
            width: "350px",
            height: "auto",
            borderRadius: "6px",
            objectFit: "cover"
          }}
        />

        <p style={{ fontSize: "16px", lineHeight: "1.6", maxWidth: "700px" }}>
          Smartphones are one of the most influential inventions in modern technology.
          They have combined communication, photography, applications, and internet
          access into one portable device. Today’s smartphone evolved over{" "}
          <strong>{yearsSince(1992)}</strong> years of innovation, changing how we live,
          work, and connect with the world.
        </p>

      </div>
    </div>
  );
}
