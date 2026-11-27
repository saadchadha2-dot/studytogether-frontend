import React, { useState, useRef } from "react";
import "../styles/Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // NOUVEAU : États pour gérer les erreurs
    const [errors, setErrors] = useState({ email: "", password: "" });

    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 10;
        const y = (e.clientY - rect.top - rect.height / 2) / 10;
        cardRef.current.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        let newErrors = { email: "", password: "" };
        let isValid = true;

        // 1. Vérification de l'email (doit contenir @)
        if (!email.includes("@")) {
            newErrors.email = "L'adresse e-mail doit contenir un '@'.";
            isValid = false;
        }

        // 2. Vérification du mot de passe (doit contenir au moins un chiffre)
        if (!/\d/.test(password)) {
            newErrors.password = "Le mot de passe doit contenir au moins un chiffre.";
            isValid = false;
        }

        setErrors(newErrors);

        // Si tout est bon, on affiche l'alerte
        if (isValid) {
            alert("Formulaire prêt ! Backend à connecter.");
        }
    };

    return (
        <div className="login-page">
            <div className="mesh-gradient">
                <div className="mesh-blob mesh-1"></div>
                <div className="mesh-blob mesh-2"></div>
                <div className="mesh-blob mesh-3"></div>
            </div>
            <div className="particles">
                {[...Array(10)].map((_, i) => <span key={i}></span>)}
            </div>

            <div className="login-shell">
                <aside className="side-showcase">
                    <header className="brand">
                        <div className="brand-mark">S</div>
                        <span className="brand-text">StudyTogether</span>
                    </header>

                    <div className="showcase-content">
                        <div className="status-pill">
                            <span className="pulse-dot" /> Salles ouvertes 24h/24 · 7j/7
                        </div>

                        <h1 className="showcase-title">
                            Étudie ensemble,<br />
                            <span className="grad">mieux se concentrer.</span>
                        </h1>

                        <p className="showcase-sub">
                            La plateforme d'étude collaborative qui optimise votre concentration.
                            Synchronisez votre Pomodoro, profitez de sons apaisants et atteignez
                            vos objectifs académiques.
                        </p>

                        <div className="room-card-wrapper" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                            <div className="room-card" ref={cardRef}>
                                <div className="room-card-top">
                                    <div className="room-card-live"><span className="live-dot" /> En direct</div>
                                    <span className="room-card-count">1/8</span>
                                </div>
                                <div className="room-card-body">
                                    <div className="room-timer">
                                        <span className="timer-label">FOCUS</span>
                                        <span className="timer-value">24:13</span>
                                        <span className="timer-mode">Pomodoro 25/5</span>
                                    </div>
                                    <div className="room-avatars">
                                        <div className="avatar" style={{ background: "#f472b6" }}>A</div>
                                        <div className="avatar" style={{ background: "#60a5fa" }}>L</div>
                                        <div className="avatar avatar-empty">+6</div>
                                    </div>
                                </div>
                                <div className="room-card-footer">
                                    <span className="room-name">Mise au point · Global</span>
                                    <button type="button" className="room-join">Rejoindre →</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer className="showcase-footer">© 2026 StudyTogether</footer>
                </aside>

                <main className="form-side">
                    <div className="form-card">
                        <div className="form-header">
                            <div className="welcome-badge"><span className="badge-dot" /> Espace personnel</div>
                            <h2>Bon retour, <br /><span className="grad-text">prêt à étudier ?</span></h2>
                            <p>Connecte-toi pour reprendre tes révisions.</p>
                        </div>

                        {/* On ajoute noValidate pour désactiver la validation HTML par défaut 
                et laisser React gérer les erreurs */}
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="field">
                                <label htmlFor="email">Adresse e-mail</label>
                                <div className="input-wrap">
                                    <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M4 7l8 5 8-5M4 7v10a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="vous@exemple.com"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            // Efface l'erreur dès que l'utilisateur retape
                                            if (errors.email) setErrors({ ...errors, email: "" });
                                        }}
                                    />
                                </div>
                                {/* Affichage de l'erreur email */}
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </div>

                            <div className="field">
                                <div className="field-row">
                                    <label htmlFor="password">Mot de passe</label>
                                    <a href="#forgot" className="forgot">Oublié ?</a>
                                </div>
                                <div className="input-wrap">
                                    <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
                                        <path d="M8 10V7a4 4 0 118 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                    </svg>
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            // Efface l'erreur dès que l'utilisateur retape
                                            if (errors.password) setErrors({ ...errors, password: "" });
                                        }}
                                    />
                                    <button type="button" className="toggle" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? "Masquer" : "Voir"}
                                    </button>
                                </div>
                                {/* Affichage de l'erreur mot de passe */}
                                {errors.password && <span className="error-text">{errors.password}</span>}
                            </div>

                            <button type="submit" className="btn-primary">
                                Se connecter
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </form>

                        <div className="or"><span></span><p>ou continuer avec</p><span></span></div>

                        <button type="button" className="btn-google">
                            <svg width="18" height="18" viewBox="0 0 48 48">
                                <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                                <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                                <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.6l6.2 5.2C36.9 39.4 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
                            </svg>
                            Google
                        </button>

                        <p className="signup">Pas encore de compte ? <a href="/register">S'inscrire</a></p>
                        <p className="guest">ou <a href="#guest">rejoindre en invité</a></p>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Login;