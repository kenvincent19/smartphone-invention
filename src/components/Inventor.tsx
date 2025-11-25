export default function Inventor() {
  return (
    <div style={{ padding: "20px 40px", color: "white" }}>

      <h1 style={{ marginBottom: "20px", fontSize: "26px", fontWeight: "bold" }}>
        Inventor of the Smartphone
      </h1>

      <div style={{ display: "flex", gap: "30px" }}>

        <img
          src="/inventor.jpg"
          style={{
            width: "350px",
            height: "auto",
            borderRadius: "6px",
            objectFit: "cover"
          }}
        />

        <p style={{ fontSize: "16px", lineHeight: "1.6", maxWidth: "700px" }}>
          The inventor of the first smartphone is Frank Canova Jr., who designed the IBM Simon Personal Communicator, 
          which was released in 1994. It was a handheld device that combined the features of a mobile phone and a PDA, 
          including a touchscreen, email, and calendar functions.
        </p>

      </div>
    </div>
  );
}
