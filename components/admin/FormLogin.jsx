import { useState } from "react";
import { loginAdmin } from "../../services/authService";
import { NAMA_TOKO } from "../../data/konfigurasi";

export default function FormLogin({ onBerhasilLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [memuat, setMemuat] = useState(false);

  async function tanganiSubmit(e) {
    e.preventDefault();
    setError(null);
    setMemuat(true);
    try {
      await loginAdmin(email, password);
      onBerhasilLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setMemuat(false);
    }
  }

  return (
    <div className="login">
      <form onSubmit={tanganiSubmit} className="kotak login__kotak">
        <h1 className="login__judul judul">Masuk admin</h1>
        <p className="login__sub">{NAMA_TOKO} · Panel pengelolaan produk</p>

        <div className="field">
          <label htmlFor="email-admin">Email</label>
          <input
            id="email-admin"
            className="input"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password-admin">Password</label>
          <input
            id="password-admin"
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="pesan-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={memuat} className="btn btn--gelap btn--penuh">
          {memuat ? "Memproses…" : "Masuk"}
        </button>
      </form>
    </div>
  );
}
