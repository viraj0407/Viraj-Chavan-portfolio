const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const modalBackdrop = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const backTop = document.querySelector(".back-top");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(el => revealObserver.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}

// Project category filters.
const filterButtons = document.querySelectorAll(".filters button");
const projectCards = document.querySelectorAll(".project-card[data-category]");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// Project detail content for the modal. Links are the verified resume URLs.
const projectDetails = {
  researchos: {
    eyebrow: "GENAI · RAG · MULTI-AGENT · IN DEVELOPMENT",
    title: "ResearchPilot — Research Intelligence Platform",
    description: "A research intelligence platform in development to automate academic paper discovery, document analysis, knowledge extraction, and research report generation. The planned architecture uses Search, Reader, Writer, and Critic agents.",
    metrics: [["4 agents","Search · Reader · Writer · Critic"],["Hybrid RAG","FAISS + BM25"],["Reranking","RRF + Cross-Encoder"],["GCN","Topic classification exploration"]],
    steps: [["01","Discovery","Search agent finds relevant research material."],["02","Reading","Reader agent extracts key information from documents."],["03","Synthesis","Writer agent prepares structured research output."],["04","Review","Critic agent evaluates and improves the draft."],["05","Retrieval","Sentence Transformer embeddings, FAISS and BM25 support hybrid retrieval."],["06","Ranking","RRF and Cross-Encoder reranking improve retrieval relevance."]],
    links: []
  },
  hospital: {
    eyebrow: "PREDICTIVE ANALYTICS · HEALTHCARE",
    title: "Indian Hospital Analysis",
    description: "Analysed 120K+ admission records across 33 hospitals to study operational bottlenecks, patient trends, length-of-stay patterns, and readmission risk. The project combines statistical analysis, predictive modelling, segmentation, and Power BI reporting.",
    metrics: [["120K+","Admissions"],["33","Hospitals"],["R² 0.87","Length-of-stay prediction"],["AUC 0.736","Readmission classification"]],
    steps: [["01","Data analysis","EDA and statistical hypothesis testing across hospital admissions."],["02","Prediction","Gradient Boosting and Random Forest models for length-of-stay prediction and readmission-risk classification."],["03","Segmentation","K-Means clustering and PCA to identify patient groups."],["04","Communication","Power BI dashboards, ROC/PR curves and heatmaps."]],
    links: [["GitHub repository","https://github.com/viraj0407/Hospital-Analysis"],["Live project","https://hospital-bottleneck-analysis.streamlit.app/"]]
  },
  mindwell: {
    eyebrow: "MACHINE LEARNING · DEPLOYED API",
    title: "MindWell AI — Student Wellbeing Score Predictor",
    description: "Built a Scikit-learn preprocessing pipeline across 4,998 student records, transformed 12 input variables into 38 model-ready features, compared regression models, tuned Random Forest, and deployed a FastAPI REST service with Pydantic validation.",
    metrics: [["4,998","Student records"],["38","Engineered features"],["0.871","Final R²"],["50","Search iterations"]],
    steps: [["01","Preprocessing","Scaling, skew transformation, ordinal encoding and one-hot encoding."],["02","Model comparison","Compared three regression models."],["03","Tuning","RandomizedSearchCV with 50 iterations and 5-fold cross-validation."],["04","Deployment","FastAPI REST API with Pydantic input validation on Render."]],
    links: [["GitHub repository","https://github.com/viraj0407/-MindWell-AI-Student-wellbeing-analytics"],["Live project","https://mindwell-ai-student-wellbeing-analytics.onrender.com/"]]
  },
  movie: {
    eyebrow: "NLP · CONTENT-BASED RECOMMENDATION",
    title: "Movie Recommender System",
    description: "Developed a content-based recommender over 4,799 movies, engineering features from genres, keywords, cast, director, and plot text to measure content similarity. The interactive Streamlit app returns 3–15 recommendations per query.",
    metrics: [["4,799","Movies"],["3–15","Recommendations per query"],["NLP","Text feature engineering"],["Streamlit","Interactive app"]],
    steps: [["01","Feature engineering","Combine genre, keyword, cast, director and plot information."],["02","Similarity","Represent movie content and calculate similarity."],["03","Recommendation","Return a ranked list of relevant movie recommendations."],["04","Application","Interactive Streamlit interface."]],
    links: [["GitHub repository","https://github.com/viraj0407/Movie_Recommendation"],["Live project","https://movierecommendation-cznkdudvgrrrupgj9nzccg.streamlit.app/"]]
  }
};

Object.assign(projectDetails, {"graph": {"eyebrow": "GRAPH NEURAL NETWORKS", "title": "GraphScholar AI", "description": "Classifies research topics from citation networks using GCN, GAT and GraphSAGE, with ONNX inference and an interactive citation explorer.", "metrics": [["3", "Benchmark datasets"], ["81.05%", "PubMed GCN accuracy"], ["30.6 ms", "Cora GAT median latency"]], "steps": [["01", "Citation graph", ""], ["02", "GNN training", ""], ["03", "ONNX inference", ""], ["04", "Interactive explorer", ""]], "links": [["GitHub", "https://github.com/viraj0407/GraphScholar-AI"], ["Live project", "https://graphscholar-ai.onrender.com"]]}, "engine": {"eyebrow": "PREDICTIVE MAINTENANCE", "title": "EngineGuard AI", "description": "Estimates remaining useful life of turbofan engines and detects anomalous sensor patterns using NASA C-MAPSS FD001.", "metrics": [["100 + 100", "Train / test engines"], ["5-fold", "Grouped validation"], ["RUL", "Life estimation"]], "steps": [["01", "Sensor processing", ""], ["02", "Rolling features", ""], ["03", "RUL prediction", ""], ["04", "Early warning", ""]], "links": []}, "emotion": {"eyebrow": "DEEP LEARNING \u00b7 NLP", "title": "EmotiSense", "description": "Classifies text into six emotion categories using a bidirectional GRU neural network and a FastAPI interface.", "metrics": [["6", "Emotion classes"], ["300", "Embedding dimensions"]], "steps": [["01", "Text preprocessing", ""], ["02", "Embedding", ""], ["03", "BiGRU", ""], ["04", "Emotion prediction", ""]], "links": []}, "grocery": {"eyebrow": "FULL-STACK ENGINEERING", "title": "Wholesale Grocery Store", "description": "Built a grocery ordering platform with authentication, cart, checkout, wholesale pricing and administration.", "metrics": [["500+", "Products"], ["10+", "APIs"]], "steps": [["01", "Catalog", ""], ["02", "Authentication", ""], ["03", "Cart and checkout", ""], ["04", "Admin tools", ""]], "links": []}});
function openProject(key) {
  const project = projectDetails[key];
  if (!project) return;
  document.getElementById("modalEyebrow").textContent = project.eyebrow;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalMetrics").innerHTML = project.metrics.map(([value,label]) =>
    `<div><strong>${value}</strong><span>${label}</span></div>`
  ).join("");
  document.getElementById("modalPipeline").innerHTML = project.steps.map(([num,title,desc]) =>
    `<div><span>${num}</span><strong>${title}</strong><p>${desc}</p></div>`
  ).join("");
  const actions = document.getElementById("modalActions");
  actions.innerHTML = project.links.length
    ? project.links.map(([label,url]) => `<a class="button secondary" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join("")
    : `<span class="link-note">No public repository or demo link provided.</span>`;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}
document.querySelectorAll("[data-open-project]").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.openProject));
});
function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
}
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
});

// Contact form opens a prefilled email draft; it does not send messages itself.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Hi Viraj,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:virajchavan177@gmail.com?subject=${subject}&body=${body}`;
});

// Back-to-top control appears after scrolling.
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
