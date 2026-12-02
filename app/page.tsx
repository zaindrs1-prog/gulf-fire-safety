"use client";

import { useEffect, useState } from "react";
import { createClient, SupabaseClient, User } from "@supabase/supabase-js";

function FalconShieldLogo({ size = 42 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M50 5 L88 22 C88 55 70 82 50 95 C30 82 12 55 12 22 L50 5 Z"
          fill="#0B172A"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M50 14 L78 28 C78 51 64 74 50 85 C36 74 22 51 22 28 L50 14 Z"
          fill="#1E293B"
        />
        <path
          d="M30 35 C42 22 55 45 75 35 C78 33 80 30 75 33 C68 38 60 30 50 42 C40 54 32 45 26 55 C22 61 24 67 30 65 C42 62 48 50 55 58 C62 66 54 75 48 78 C42 81 35 78 30 72"
          stroke="#F97316"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M35 48 C42 40 48 52 58 48 C68 44 72 50 68 55 C62 61 55 58 48 65 C41 72 38 64 35 58"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M68 36 C72 37 75 39 78 37 C79 36 78 38 76 40 C73 43 68 42 66 40 L68 36 Z"
          fill="#F97316"
        />
      </svg>
    </div>
  );
}

export default function HomePage() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("UAE");
  const [city, setCity] = useState("Dubai");
  const [tradeLicense, setTradeLicense] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      setErrorMsg("Supabase environment variables are missing in Vercel.");
      setLoading(false);
      return;
    }

    const client = createClient(url, anonKey);
    setSupabase(client);

    client.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              company_name: companyName.trim(),
              country,
              city: city.trim() || country,
              trade_license: tradeLicense.trim() || "PENDING-REG",
            },
          },
        });

        if (error) {
          setErrorMsg(error.message);
        } else if (data.user && !data.session) {
          setErrorMsg(
            "Account created, but email confirmation is still ON in Supabase. Turn off 'Confirm email' in Supabase Auth settings."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMsg(error.message);
        }
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B172A",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        Loading ShieldFlow Gulf...
      </div>
    );
  }

  if (user) {
    const meta = user.user_metadata || {};
    const userCompany = meta.company_name || "My Fire & MEP Company";
    const userCountry = meta.country || "UAE";
    const userCity = meta.city || "Dubai";
    const userLicense = meta.trade_license || "REG-ACTIVE";
    const userName = meta.full_name || user.email || "User";

    const params = new URLSearchParams({
      company: userCompany,
      country: userCountry,
      city: userCity,
      license: userLicense,
      user: userName,
      email: user.email || "",
    });

    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <div
          style={{
            backgroundColor: "#0B172A",
            color: "#ffffff",
            padding: "8px 16px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            fontSize: "12px",
            fontFamily: "sans-serif",
            borderBottom: "1px solid #1e293b",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FalconShieldLogo size={24} />
            <div>
              <strong style={{ color: "#F97316" }}>{userCompany}</strong> ({userCountry}) •{" "}
              <span>{userName}</span> ({user.email})
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#334155",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "5px 12px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "12px",
            }}
          >
            Sign Out
          </button>
        </div>

        <iframe
          src={`/demo.html?${params.toString()}`}
          title="ShieldFlow Gulf"
          style={{
            flex: 1,
            width: "100%",
            border: "none",
            display: "block",
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0B172A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          padding: "28px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <FalconShieldLogo size={46} />
          <div>
            <h1 style={{ margin: 0, fontSize: "18px", color: "#0B172A" }}>ShieldFlow Gulf</h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>
              Fire Safety. Engineering. Compliance.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            backgroundColor: "#f1f5f9",
            padding: "4px",
            borderRadius: "8px",
            marginBottom: "18px",
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg("");
            }}
            style={{
              padding: "8px",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: mode === "login" ? "#0B172A" : "transparent",
              color: mode === "login" ? "#ffffff" : "#475569",
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setErrorMsg("");
            }}
            style={{
              padding: "8px",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "13px",
              cursor: "pointer",
              backgroundColor: mode === "signup" ? "#0B172A" : "transparent",
              color: mode === "signup" ? "#ffffff" : "#475569",
            }}
          >
            Sign Up
          </button>
        </div>

        {errorMsg && (
          <div
            style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              padding: "10px 12px",
              borderRadius: "8px",
              fontSize: "12px",
              marginBottom: "14px",
            }}
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {mode === "signup" && (
            <>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Eng. Ahmed Al-Mansoori"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "14px",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Al-Burooj Fire & MEP LLC"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "14px",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "14px",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <option value="UAE">UAE (United Arab Emirates)</option>
                    <option value="KSA">KSA (Saudi Arabia)</option>
                    <option value="QAT">Qatar</option>
                    <option value="KWT">Kuwait</option>
                    <option value="OMN">Oman</option>
                    <option value="BHR">Bahrain</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dubai / Riyadh / Doha"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "14px",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
                  Trade License / CR No. (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. DED-884120"
                  value={tradeLicense}
                  onChange={(e) => setTradeLicense(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "14px",
                  }}
                />
              </div>
            </>
          )}

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
              Work Email *
            </label>
            <input
              type="email"
              required
              placeholder="engineer@company.ae"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "14px",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "4px" }}>
              Password (min 6 characters) *
            </label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "14px",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              marginTop: "6px",
              backgroundColor: "#F97316",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              padding: "11px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: submitting ? "not-allowed" : "pointer",
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting
              ? "Please wait..."
              : mode === "signup"
              ? "Create Account & Enter App"
              : "Login to ShieldFlow Gulf"}
          </button>
        </form>
      </div>
    </div>
  );
}
