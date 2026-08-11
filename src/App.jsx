import me from './assets/me.png'


function App() {
  return (
    <div
      style={{
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        textAlign: "center",
        backgroundColor: "#E3F2FD",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
        
      }}
    >
      <img
        src={me}
        alt="Profile"
        style={{ borderRadius: "50%" }}
        width="100"
        height="100"
        
      />

      <h2>Hapsat Muhammed</h2>
      <p><b>Front-End Developer</b></p>
      <p>No.32 Mayo Balwa Street</p>
      <p>muhammaedhapsat20@gmail.com</p>
      <p>07068897971</p>
      <p>📍 Adamawa Nigeria</p>
      
    </div>
  );
}

export default App;