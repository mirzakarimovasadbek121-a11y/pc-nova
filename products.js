(function () {
  const BRANDS = [
    { name: "Apple MacBook", accent: "#a855f7", bg1: "#18181b", bg2: "#27272a", series: ["MacBook Air M3", "MacBook Air M4", "MacBook Pro 14 M3 Pro", "MacBook Pro 14 M4 Pro", "MacBook Pro 16 M4 Max", "Mac Studio M2 Ultra", "Mac mini M4 Pro"] },
    { name: "ASUS", accent: "#ef4444", bg1: "#0f172a", bg2: "#3f131e", series: ["ROG Strix Scar 18", "ROG Zephyrus G16", "TUF Gaming A16", "Zenbook 14 OLED", "ProArt StudioBook 16", "ExpertBook B9", "ROG Strix G35CH"] },
    { name: "Acer", accent: "#22c55e", bg1: "#052e16", bg2: "#0f172a", series: ["Predator Helios 18", "Predator Triton 17 X", "Nitro 16", "Swift Go 14", "Aspire Vero 15", "ConceptD 7 Ezel", "Predator Orion 7000"] },
    { name: "Lenovo", accent: "#e11d48", bg1: "#111827", bg2: "#311022", series: ["Legion Pro 7i", "Legion Slim 5", "ThinkPad X1 Carbon Gen 12", "ThinkPad P16 Gen 2", "Yoga 9i 2-in-1", "ThinkCentre Neo 50t", "LOQ 15IRX9"] },
    { name: "HP", accent: "#0ea5e9", bg1: "#0c4a6e", bg2: "#0f172a", series: ["Omen Transcend 16", "Victus 16", "EliteBook 840 G11", "ZBook Fury 16 G11", "Pavilion Aero 13", "ProDesk 400 G9", "Omen 45L"] },
    { name: "Dell", accent: "#38bdf8", bg1: "#0f172a", bg2: "#1e3a8a", series: ["XPS 13 Plus", "XPS 16", "Latitude 7450", "Precision 5690", "Inspiron 16 Plus", "OptiPlex 7010 Tower", "G16 Gaming"] },
    { name: "MSI", accent: "#f97316", bg1: "#18181b", bg2: "#431407", series: ["Titan 18 HX", "Raider GE78 HX", "Stealth 16 AI Studio", "Prestige 16 AI", "Summit E16 Flip", "CreatorPro X18", "MEG Aegis Ti5"] },
    { name: "Razer", accent: "#10b981", bg1: "#030712", bg2: "#064e3b", series: ["Blade 16", "Blade 18", "Blade 14", "Book 13", "Tomahawk ATX", "Blade 15 Advanced", "Blade 17 Pro"] },
    { name: "Microsoft Surface", accent: "#3b82f6", bg1: "#0f172a", bg2: "#172554", series: ["Surface Laptop 7", "Surface Pro 11", "Surface Laptop Studio 2", "Surface Studio 2+", "Surface Go 4", "Surface Laptop 6 Business", "Surface Pro 10"] },
    { name: "Samsung", accent: "#6366f1", bg1: "#090d16", bg2: "#1e1b4b", series: ["Galaxy Book4 Ultra", "Galaxy Book4 Pro 360", "Galaxy Book4 Edge", "Galaxy Book4", "Galaxy Book3 Ultra", "Galaxy Book4 Pro 16", "Galaxy Book4 360"] },
    { name: "Gigabyte", accent: "#f59e0b", bg1: "#111827", bg2: "#451a03", series: ["AORUS 17X", "AERO 16 OLED", "G5 KF", "AORUS Master 16", "AERO 14 OLED", "AORUS Model S", "G6X"] },
    { name: "Alienware", accent: "#06b6d4", bg1: "#020617", bg2: "#164e63", series: ["Area-51m R2", "m16 R2", "m18 R2", "x16 R2", "Aurora R16", "x14 R2", "m15 R7"] }
  ];

  const CATEGORIES = [
    "Gaming PC",
    "Gaming Laptop",
    "Business Laptop",
    "Office Computer",
    "Ultrabook",
    "Workstation",
    "MacBook",
    "Desktop PC"
  ];

  const CPUS = [
    "Intel Core Ultra 9 185H",
    "Intel Core i9-14900HX",
    "AMD Ryzen 9 8945HS",
    "Apple M4 Max (16-core)",
    "Apple M3 Pro (12-core)",
    "Intel Xeon W9-3495X",
    "Intel Core i7-14700F",
    "AMD Ryzen 7 7800X3D",
    "Intel Core Ultra 7 155H",
    "Snapdragon X Elite"
  ];

  const RAMS = ["16GB DDR5", "32GB DDR5", "64GB DDR5", "128GB DDR5", "24GB Unified", "48GB Unified"];
  const SSDS = ["512GB NVMe Gen4", "1TB NVMe Gen4", "2TB NVMe Gen4", "4TB NVMe RAID"];
  const GPUS = [
    "NVIDIA RTX 4090 16GB",
    "NVIDIA RTX 4080 12GB",
    "NVIDIA RTX 4070 8GB",
    "NVIDIA RTX 4060 8GB",
    "NVIDIA RTX 6000 Ada 48GB",
    "Apple 40-Core GPU",
    "Intel Arc Graphics",
    "AMD Radeon RX 7900 XTX"
  ];
  const DISPLAYS = ['13.3" FHD+', '14.0" 2.8K OLED', '15.6" QHD 240Hz', '16.0" 4K Mini-LED', '17.3" QHD 240Hz', '18.0" UHD+ 120Hz', '27.0" 4K IPS'];

  function escXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildProductSvgDataUri(brandObj, seriesName, category, gpuText) {
    const isTower = category === "Gaming PC" || category === "Desktop PC" || category === "Workstation";
    const safeBrand = escXml(brandObj.name.toUpperCase());
    const safeSeries = escXml(seriesName);
    const safeCat = escXml(category.toUpperCase());
    const safeGpu = escXml(gpuText);
    const acc = brandObj.accent;
    const bg1 = brandObj.bg1;
    const bg2 = brandObj.bg2;

    let hardwareSvg = "";
    if (isTower) {
      hardwareSvg = `
        <rect x="95" y="70" width="360" height="225" rx="14" fill="#0b1120" stroke="${acc}" stroke-width="3"/>
        <rect x="109" y="84" width="332" height="197" rx="8" fill="#111827"/>
        <polygon points="109,281 240,145 350,235 441,115 441,281" fill="${acc}" opacity="0.22"/>
        <rect x="245" y="295" width="60" height="42" fill="#334155"/>
        <rect x="200" y="337" width="150" height="12" rx="6" fill="#475569"/>
        <rect x="495" y="62" width="195" height="295" rx="16" fill="#090d16" stroke="${acc}" stroke-width="3.5"/>
        <rect x="513" y="80" width="159" height="259" rx="10" fill="#111827"/>
        <circle cx="592" cy="135" r="32" fill="none" stroke="${acc}" stroke-width="4"/>
        <circle cx="592" cy="135" r="14" fill="${acc}" opacity="0.35"/>
        <circle cx="592" cy="215" r="32" fill="none" stroke="${acc}" stroke-width="4"/>
        <circle cx="592" cy="215" r="14" fill="${acc}" opacity="0.35"/>
        <circle cx="592" cy="295" r="32" fill="none" stroke="${acc}" stroke-width="4"/>
        <circle cx="592" cy="295" r="14" fill="${acc}" opacity="0.35"/>
        <text x="275" y="175" font-family="Arial,sans-serif" font-size="22" font-weight="bold" fill="#ffffff" text-anchor="middle">${safeBrand}</text>
        <text x="275" y="205" font-family="Arial,sans-serif" font-size="16" fill="#e2e8f0" text-anchor="middle">${safeSeries}</text>
        <text x="275" y="232" font-family="Arial,sans-serif" font-size="13" fill="${acc}" text-anchor="middle">${safeGpu}</text>
      `;
    } else {
      hardwareSvg = `
        <rect x="165" y="58" width="470" height="275" rx="16" fill="#090d16" stroke="${acc}" stroke-width="3.5"/>
        <rect x="181" y="74" width="438" height="243" rx="9" fill="#111827"/>
        <circle cx="400" cy="66" r="3.5" fill="#94a3b8"/>
        <polygon points="181,317 310,165 440,255 619,105 619,317" fill="${acc}" opacity="0.24"/>
        <path d="M90 340 L710 340 L752 396 Q757 406 742 406 L58 406 Q43 406 48 396 Z" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <rect x="155" y="352" width="490" height="22" rx="4" fill="#0f172a"/>
        <rect x="335" y="381" width="130" height="15" rx="4" fill="#334155"/>
        <text x="400" y="168" font-family="Arial,sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">${safeBrand}</text>
        <text x="400" y="202" font-family="Arial,sans-serif" font-size="18" font-weight="bold" fill="#f8fafc" text-anchor="middle">${safeSeries}</text>
        <text x="400" y="232" font-family="Arial,sans-serif" font-size="14" fill="${acc}" text-anchor="middle">${safeGpu}</text>
      `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="480" fill="url(#g)"/>
      <rect x="24" y="20" width="170" height="28" rx="14" fill="${acc}" opacity="0.22"/>
      <text x="109" y="39" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">${safeCat}</text>
      <text x="772" y="39" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#94a3b8" text-anchor="end">NOVA_PC</text>
      ${hardwareSvg}
      <text x="400" y="452" font-family="Arial,sans-serif" font-size="14" fill="#cbd5e1" text-anchor="middle">${safeBrand} • ${safeSeries}</text>
    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function pickCategory(brandName, idx) {
    if (brandName === "Apple MacBook") {
      return idx % 6 === 0 ? "Workstation" : "MacBook";
    }
    return CATEGORIES[idx % CATEGORIES.length];
  }

  const catalog = [];
  let id = 1;

  BRANDS.forEach((brand, bIdx) => {
    for (let m = 0; m < 14; m++) {
      const series = brand.series[m % brand.series.length];
      const tierTag = m >= 7 ? "Pro Edition" : "2026 Edition";
      const category = pickCategory(brand.name, bIdx * 3 + m);
      const cpu = CPUS[(bIdx + m) % CPUS.length];
      const ram = RAMS[(bIdx * 2 + m) % RAMS.length];
      const ssd = SSDS[(bIdx + m * 2) % SSDS.length];
      const gpu = GPUS[(bIdx * 3 + m) % GPUS.length];
      const display = DISPLAYS[(bIdx + m * 3) % DISPLAYS.length];

      let basePrice = 850 + ((bIdx * 135 + m * 140) % 3400);
      if (category === "Gaming PC" || category === "Workstation") basePrice += 550;
      if (category === "Office Computer") basePrice = 540 + ((bIdx * 45 + m * 55) % 420);

      const hasDiscount = (id % 3 === 0) || (id % 5 === 0);
      const oldPrice = hasDiscount ? Math.round(basePrice * 1.18) : null;
      const inStock = (id % 11 !== 0);
      const isNew = id > 130 || (m >= 11);
      const modelCode = `${brand.name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase()}-${100 + id}`;

      catalog.push({
        id,
        sku: modelCode,
        name: `${brand.name} ${series} (${tierTag})`,
        brand: brand.name,
        model: series,
        category,
        price: basePrice,
        oldPrice,
        discountPercent: hasDiscount && oldPrice ? Math.round(((oldPrice - basePrice) / oldPrice) * 100) : 0,
        isNew,
        inStock,
        image: buildProductSvgDataUri(brand, series, category, gpu),
        cpu,
        ram,
        ssd,
        gpu,
        display,
        desc: {
          uz: `${brand.name} ${series} — ${cpu}, ${ram} va ${ssd} bilan jihozlangan yuqori unumdorlikdagi tizim.`,
          en: `${brand.name} ${series} — High-performance system powered by ${cpu}, ${ram}, and ${ssd}.`,
          ru: `${brand.name} ${series} — Высокопроизводительная система на базе ${cpu}, ${ram} и ${ssd}.`
        },
        details: {
          uz: `${brand.name} ${series} (${tierTag}) modeli ${gpu} grafik tezlatgichi va ${display} ekran bilan ishlab chiqilgan. Og'ir vazifalar, dasturlash, dizayn va zamonaviy o'yinlar uchun barqaror sovitish tizimi hamda rasmiy kafolatga ega.`,
          en: `The ${brand.name} ${series} (${tierTag}) is engineered with ${gpu} graphics and a ${display} display. Built for demanding workloads, software engineering, creative design, and modern gaming with reliable thermal cooling and official warranty.`,
          ru: `Модель ${brand.name} ${series} (${tierTag}) оснащена графикой ${gpu} и дисплеем ${display}. Подходит для сложных задач, разработки, дизайна и современных игр, имеет эффективное охлаждение и официальную гарантию.`
        }
      });
      id++;
    }
  });

  window.NOVA_PRODUCTS = catalog;
})();
