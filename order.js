const MAX_ITEMS = 50;
const MAX_QTY_PER_ITEM = 20;

function sanitizeText(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isValidPhone(phone) {
  const cleaned = phone.replace(/[\s()-]/g, "");
  return /^\+?[0-9]{7,15}$/.test(cleaned);
}

function generateOrderNumber() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NPC-${y}${m}${d}-${rand}`;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in Vercel Environment Variables.");
    return res.status(500).json({
      ok: false,
      error: "Server configuration error: Telegram credentials not set."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload." });
    }
  }

  if (!body || typeof body !== "object") {
    return res.status(400).json({ ok: false, error: "Request body is required." });
  }

  const customerName = sanitizeText(body.customerName, 120);
  const phone = sanitizeText(body.phone, 30);
  const address = sanitizeText(body.address, 300);
  const notes = sanitizeText(body.notes, 300);
  const paymentMethod = sanitizeText(body.paymentMethod || "Naqd / Karta", 60);
  const items = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 2) {
    return res.status(400).json({ ok: false, error: "Mijoz ismi kamida 2 ta belgidan iborat bo'lishi kerak." });
  }
  if (!isValidPhone(phone)) {
    return res.status(400).json({ ok: false, error: "Telefon raqami noto'g'ri formatda kiritilgan." });
  }
  if (address.length < 5) {
    return res.status(400).json({ ok: false, error: "Yetkazib berish manzilini to'liq kiriting." });
  }
  if (items.length === 0 || items.length > MAX_ITEMS) {
    return res.status(400).json({ ok: false, error: "Buyurtmada kamida 1 ta mahsulot bo'lishi shart." });
  }

  const normalizedItems = [];
  let grandTotal = 0;

  for (const raw of items) {
    if (!raw || typeof raw !== "object") {
      return res.status(400).json({ ok: false, error: "Mahsulot ma'lumotlari noto'g'ri." });
    }
    const name = sanitizeText(raw.name, 160);
    const model = sanitizeText(raw.model || raw.brand || "Standard", 120);
    const qty = Number(raw.quantity);
    const unitPrice = Number(raw.price);

    if (!name || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_ITEM) {
      return res.status(400).json({ ok: false, error: "Mahsulot nomi yoki soni noto'g'ri." });
    }
    if (!Number.isFinite(unitPrice) || unitPrice <= 0 || unitPrice > 200000) {
      return res.status(400).json({ ok: false, error: "Mahsulot narxi noto'g'ri." });
    }

    const lineTotal = Number((qty * unitPrice).toFixed(2));
    grandTotal = Number((grandTotal + lineTotal).toFixed(2));
    normalizedItems.push({ name, model, qty, unitPrice, lineTotal });
  }

  const orderNumber = generateOrderNumber();
  const orderDate = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

  const itemsText = normalizedItems
    .map((it, idx) => {
      return [
        `${idx + 1}. <b>${escapeHtml(it.name)}</b>`,
        `   • Model: <code>${escapeHtml(it.model)}</code>`,
        `   • Soni: <b>${it.qty}</b> ta`,
        `   • Bitta narxi: <b>$${it.unitPrice.toLocaleString("en-US")}</b>`,
        `   • Jami: <b>$${it.lineTotal.toLocaleString("en-US")}</b>`
      ].join("\n");
    })
    .join("\n\n");

  const messageLines = [
    "<b>NOVA_PC — YANGI BUYURTMA</b>",
    "━━━━━━━━━━━━━━━━━━━━",
    `🆔 <b>Buyurtma raqami:</b> <code>${escapeHtml(orderNumber)}</code>`,
    `📅 <b>Buyurtma sanasi:</b> <code>${escapeHtml(orderDate)}</code>`,
    `👤 <b>Mijoz ismi:</b> ${escapeHtml(customerName)}`,
    `📞 <b>Telefon raqami:</b> <code>${escapeHtml(phone)}</code>`,
    `📍 <b>Yetkazib berish manzili:</b> ${escapeHtml(address)}`,
    `💳 <b>To'lov usuli:</b> ${escapeHtml(paymentMethod)}`,
    notes ? `📝 <b>Izoh:</b> ${escapeHtml(notes)}` : null,
    "━━━━━━━━━━━━━━━━━━━━",
    "🖥 <b>BUYURTMA TARKIBI:</b>\n",
    itemsText,
    "━━━━━━━━━━━━━━━━━━━━",
    `💰 <b>UMUMIY BUYURTMA NARXI: $${grandTotal.toLocaleString("en-US")}</b>`
  ].filter(Boolean);

  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: messageLines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true
      })
    });

    const tgData = await tgResponse.json().catch(() => null);

    if (!tgResponse.ok || !tgData || !tgData.ok) {
      console.error("Telegram API error:", tgData);
      return res.status(502).json({
        ok: false,
        error: "Buyurtmani Telegram botga yuborishda xatolik yuz berdi.",
        details: tgData && tgData.description ? tgData.description : "Telegram API error"
      });
    }

    return res.status(200).json({
      ok: true,
      orderNumber,
      orderDate,
      totalAmount: grandTotal
    });
  } catch (err) {
    console.error("Telegram network error:", err);
    return res.status(502).json({
      ok: false,
      error: "Telegram serveri bilan aloqa o'rnatilmadi."
    });
  }
};
