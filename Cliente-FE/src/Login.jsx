import { useState } from "react";
import API from "./utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // limpiar error al intentar

    try {
      console.log("Enviando:", { email, password });

      const response = await API.post("/signin", {
        email,
        password,
      });

      console.log("RESPUESTA DEL BACKEND:", response);

      // Guardar token
      localStorage.setItem("token", response.data.token);

      alert("¡Login exitoso!");

      // Redirigir (si querés)
      // window.location.href = "/protected";

    } catch (err) {
      console.log("ERROR COMPLETO:", err);
      console.log("RESPONSE:", err.response);
      console.log("DATA:", err.response?.data);
      console.log("STATUS:", err.response?.status);

      // Mensaje mostrado al usuario
      setError(err.response?.data?.message || "Error inesperado");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Entrar</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
