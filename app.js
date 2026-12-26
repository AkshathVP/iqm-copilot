// DOM Elements
const sliders = {
  sleekRobust: document.getElementById("sSleekRobust"),
  gentlePowerful: document.getElementById("sGentlePowerful"),
  organicGeometric: document.getElementById("sOrganicGeometric"),
  playfulMinimal: document.getElementById("sPlayfulMinimal"),
};

const gateSliders = {
  marketing: document.getElementById("gMarketing"),
  engineering: document.getElementById("gEngineering"),
  manufacturing: document.getElementById("gManufacturing"),
};

const wordCloudEl = document.getElementById("wordCloud");
const colorPaletteEl = document.getElementById("colorPalette");
const materialRecEl = document.getElementById("materialRec");
const formRecEl = document.getElementById("formRec");

const valMarketing = document.getElementById("valMarketing");
const valEngineering = document.getElementById("valEngineering");
const valManufacturing = document.getElementById("valManufacturing");
const verdictBox = document.getElementById("verdictBox");
const verdictTitle = document.getElementById("verdictTitle");
const verdictDesc = document.getElementById("verdictDesc");
const exportBtn = document.getElementById("exportBtn");

// Keyword pools tied to bipolar semantic axes
const keywordPools = {
  sleek: ["Aerodynamic", "Precision", "Razor-Thin", "Streamlined", "Refined", "Fluid"],
  robust: ["Armored", "Heavy-Duty", "Industrial", "Tactile", "Solid", "Reinforced"],
  gentle: ["Approachable", "Soft-Touch", "Calm", "Whisper-Quiet", "Warm", "Balanced"],
  powerful: ["High-Torque", "Dynamic", "Bold", "Assertive", "Performance", "Driven"],
  organic: ["Biomimetic", "Sculpted", "Natural", "Flowing", "Ergonomic", "Curvilinear"],
  geometric: ["Architectural", "Chamfered", "Modular", "Crisp", "Symmetrical", "Grid-Based"],
  playful: ["Expressive", "Vibrant", "Youthful", "Unexpected", "Friendly", "Pop"],
  minimal: ["Pure", "Essential", "Monolithic", "Clutter-Free", "Timeless", "Understated"],
};

function updateWordCloudAndMoodBoard() {
  const sr = Number(sliders.sleekRobust.value);
  const gp = Number(sliders.gentlePowerful.value);
  const og = Number(sliders.organicGeometric.value);
  const pm = Number(sliders.playfulMinimal.value);

  // Build weighted word cloud
  const words = [];
  const pushAxis = (val, leftKey, rightKey) => {
    const rightWeight = val / 100;
    const leftWeight = 1 - rightWeight;
    keywordPools[leftKey].slice(0, 3).forEach((w) => words.push({ word: w, weight: leftWeight }));
    keywordPools[rightKey].slice(0, 3).forEach((w) => words.push({ word: w, weight: rightWeight }));
  };

  pushAxis(sr, "sleek", "robust");
  pushAxis(gp, "gentle", "powerful");
  pushAxis(og, "organic", "geometric");
  pushAxis(pm, "playful", "minimal");

  words.sort((a, b) => b.weight - a.weight);

  wordCloudEl.innerHTML = words
    .map(({ word, weight }) => {
      const size = (0.78 + weight * 0.55).toFixed(2);
      const opacity = (0.45 + weight * 0.55).toFixed(2);
      return `<span class="word-pill" style="font-size:${size}rem; opacity:${opacity}; font-weight:${weight > 0.6 ? 700 : 500};">${word}</span>`;
    })
    .join("");

  // Color Palette selection based on semantic blend
  let palette;
  if (pm >= 60 && sr < 50) {
    palette = ["#F4F6F8", "#94A3B8", "#334155", "#3B82F6"]; // Clean Minimal Tech
  } else if (sr >= 60 && gp >= 60) {
    palette = ["#1F2937", "#374151", "#6B7280", "#F97316"]; // Industrial Rugged
  } else if (og < 45 && pm < 55) {
    palette = ["#ECFDF5", "#6EE7B7", "#059669", "#FEF3C7"]; // Organic Fresh
  } else {
    palette = ["#E2E8F0", "#64748B", "#0F172A", "#EF4444"]; // Balanced Red Dot Accent
  }

  colorPaletteEl.innerHTML = palette
    .map((hex) => `<div class="swatch" style="background:${hex};">${hex}</div>`)
    .join("");

  // Material & Surface Finish recommendation
  const finish =
    sr >= 55
      ? "Bead-blasted matte ABS/PC with textured grip inserts (VDI 24–27)"
      : "Fine satin-matte ABS (SPI C-2) with subtle micro-chamfered gloss parting lines";
  const accentMat =
    gp >= 55
      ? "anodized aluminum trim ring & crisp laser-etched icons"
      : "soft-touch TPE overmold & subtle diffused status LED";
  materialRecEl.textContent = `${finish}, paired with ${accentMat}.`;

  // Form Language & Metaphor Direction
  const geometry =
    og >= 55
      ? "Architectural crisp edges, tight fillet radii (R1.5–R3mm), and clear datum lines signaling precision."
      : "Continuous compound curvature (G2/G3 fillets), soft transitions, and nature-inspired silhouettes.";
  const stance =
    sr >= 55
      ? "Wide, planted footprint with visible structural ribs conveying durability and trust."
      : "Cantilevered, slimmed profile with concealed fasteners conveying effortless elegance.";
  formRecEl.textContent = `${geometry} ${stance}`;
}

function updateRedDotGate() {
  const m = Number(gateSliders.marketing.value);
  const e = Number(gateSliders.engineering.value);
  const mf = Number(gateSliders.manufacturing.value);

  valMarketing.textContent = `${m}/10`;
  valEngineering.textContent = `${e}/10`;
  valManufacturing.textContent = `${mf}/10`;

  const avg = ((m + e + mf) / 3).toFixed(1);
  const minScore = Math.min(m, e, mf);

  if (avg >= 7 && minScore >= 6) {
    verdictBox.className = "verdict accept";
    verdictTitle.textContent = `ACCEPT (Avg ${avg}/10) — Proceed to Detailed CAD & CAE`;
    verdictDesc.textContent =
      "All three IQM triangulation pillars pass threshold. Ready for moldability checks, structural simulation, and final prototyping.";
  } else {
    verdictBox.className = "verdict iterate";
    const bottleneck =
      minScore === m ? "Marketing (Visual Appeal)" : minScore === e ? "Engineering (Function/Ergonomics)" : "Manufacturing (Moldability/Cost)";
    verdictTitle.textContent = `ITERATE (Avg ${avg}/10) — Loop Back to Semantic Ideation`;
    verdictDesc.textContent = `Bottleneck detected in ${bottleneck} (${minScore}/10). Refine form language, draft angles, or materials before committing to tooling.`;
  }
}

// Export brief as clean Markdown summary
exportBtn.addEventListener("click", () => {
  const product = document.getElementById("productName").value || "Untitled Product";
  const user = document.getElementById("targetUser").value || "General Users";
  const constraints = document.getElementById("constraints").value || "None specified";

  const brief = `# IQM Design Brief: ${product}
- **Target User:** ${user}
- **Scope / Constraints:** ${constraints}
- **Semantic Profile:** Sleek/Robust (${sliders.sleekRobust.value}/100), Gentle/Powerful (${sliders.gentlePowerful.value}/100), Organic/Geometric (${sliders.organicGeometric.value}/100), Playful/Minimal (${sliders.playfulMinimal.value}/100)
- **Materials:** ${materialRecEl.textContent}
- **Form Direction:** ${formRecEl.textContent}
- **Red Dot Gate:** Marketing ${gateSliders.marketing.value}/10 | Engineering ${gateSliders.engineering.value}/10 | Manufacturing ${gateSliders.manufacturing.value}/10 -> ${verdictTitle.textContent}`;

  navigator.clipboard.writeText(brief).then(() => {
    exportBtn.textContent = "Copied to Clipboard!";
    setTimeout(() => {
      exportBtn.textContent = "Copy IQM Design Brief to Clipboard";
    }, 2000);
  });
});

// Event Listeners
Object.values(sliders).forEach((el) => el.addEventListener("input", updateWordCloudAndMoodBoard));
Object.values(gateSliders).forEach((el) => el.addEventListener("input", updateRedDotGate));

// Initial render
updateWordCloudAndMoodBoard();
updateRedDotGate();
