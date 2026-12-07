function sanitizeStr(v, max = 200) {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, max);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({
      ok: false,
      error: "Supabase kalitlari (SUPABASE_URL, SUPABASE_ANON_KEY) Vercel Environment Variables'ga kiritilmagan."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Noto'g'ri JSON so'rov." });
    }
  }

  const action = sanitizeStr(body && body.action, 30);
  const email = sanitizeStr(body && body.email, 160);
  const password = typeof (body && body.password) === "string" ? body.password : "";
  const fullName = sanitizeStr(body && body.fullName, 120);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "To'g'ri email manzilini kiriting." });
  }
  if (!password || password.length < 6) {
    return res.status(400).json({ ok: false, error: "Parol kamida 6 ta belgidan iborat bo'lishi kerak." });
  }

  const headers = {
    "Content-Type": "application/json",
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`
  };

  try {
    if (action === "signup") {
      if (fullName.length < 2) {
        return res.status(400).json({ ok: false, error: "Ismingizni to'liq kiriting." });
      }
      const response = await fetch(`${supabaseUrl}/auth/v1/signup`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          email,
          password,
          data: { full_name: fullName }
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          error: data.msg || data.error_description || data.error || "Ro'yxatdan o'tishda xatolik."
        });
      }
      return res.status(200).json({
        ok: true,
        user: data.user || { email, user_metadata: { full_name: fullName } },
        session: data.session || null
      });
    }

    if (action === "login") {
      const response = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers,
        body: JSON.stringify({ email, password })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          error: data.error_description || data.msg || "Email yoki parol noto'g'ri."
        });
      }
      return res.status(200).json({
        ok: true,
        user: data.user,
        session: {
          access_token: data.access_token,
          expires_in: data.expires_in,
          token_type: data.token_type
        }
      });
    }

    return res.status(400).json({ ok: false, error: "Noto'g'ri autentifikatsiya amali." });
  } catch (err) {
    console.error("Supabase auth error:", err);
    return res.status(502).json({ ok: false, error: "Autentifikatsiya xizmatiga ulanib bo'lmadi." });
  }
};
