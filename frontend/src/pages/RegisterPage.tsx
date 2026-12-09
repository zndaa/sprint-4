import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { registerUser } from "../api/auth-service";
import { useAuth } from "../context/AuthContext";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError("");
    const found: RegisterErrors = {};

    if (name.trim().length < 3) {
      found.name = "Ad soyad en az 3 karakter olmalı.";
    }
    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta girin.";
    }
    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalı.";
    }
    if (password2 !== password) {
      found.password2 = "Şifreler aynı değil.";
    }

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      await login(email.trim(), password);
      navigate("/admin");
    } catch (err) {
      if (!axios.isAxiosError(err) || !err.response) {
        setApiError("Sunucuya ulaşılamadı.");
      } else if (err.response.status === 409) {
        setApiError("Bu e-posta zaten kayıtlı.");
      } else {
        setApiError("Kayıt işlemi başarısız.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-sayfasi">
      <h2 className="bolum-baslik">Kayıt Ol</h2>

      {apiError && (
        <p role="alert" className="hata-metni" style={{ marginBottom: "15px" }}>
          {apiError}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="etkinlik-formu">
        <div className="form-grup">
          <label htmlFor="name">Ad Soyad</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name && <span className="hata-metni">{errors.name}</span>}
        </div>

        <div className="form-grup">
          <label htmlFor="email">E-posta</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && <span className="hata-metni">{errors.email}</span>}
        </div>

        <div className="form-grup">
          <label htmlFor="password">Şifre</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && <span className="hata-metni">{errors.password}</span>}
        </div>

        <div className="form-grup">
          <label htmlFor="password2">Şifre (Tekrar)</label>
          <input
            id="password2"
            type="password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            aria-invalid={errors.password2 ? true : undefined}
          />
          {errors.password2 && <span className="hata-metni">{errors.password2}</span>}
        </div>

        <button type="submit" className="btn-detay" disabled={submitting}>
          {submitting ? "Kaydediliyor..." : "Kayıt Ol"}
        </button>
      </form>

      <div style={{ marginTop: "15px", fontSize: "14px" }}>
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </div>
    </section>
  );
}