const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const modalBackdrop = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const backTop = document.querySelector(".back-top");
let lastFocused = null;

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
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
    filterButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// Project detail content for the modal. Links are the verified resume URLs.
const projectDetails = {
  hospital: {
    eyebrow: "PREDICTIVE ANALYTICS · HEALTHCARE",
    title: "Indian Hospital Analysis",
    description: "Analysed 120K+ admission records across 33 hospitals to study operational bottlenecks, patient trends, length-of-stay patterns, and readmission risk. The project combines statistical analysis, predictive modelling, segmentation, and Power BI reporting.",
    metrics: [["120K+","Admissions"],["33","Hospitals"],["R² 0.532","Length-of-stay prediction"],["AUC 0.736","Readmission classification"]],
    steps: [["01","Data analysis","EDA and statistical hypothesis testing across hospital admissions."],["02","Prediction","Gradient Boosting and Random Forest models for length-of-stay prediction and readmission-risk classification."],["03","Segmentation","K-Means clustering and PCA to identify patient groups."],["04","Communication","Power BI dashboards, ROC/PR curves and heatmaps."]],
    links: [["GitHub repository","https://github.com/viraj0407/Hospital-Analysis"],["Live project","https://hospital-bottleneck-analysis.streamlit.app/"]]
  },
  mindwell: {
    eyebrow: "MACHINE LEARNING · DEPLOYED API",
    title: "MindWell AI — Student Wellbeing Score Predictor",
    description: "Built a Scikit-learn preprocessing pipeline across 4,998 student records, transformed 12 input variables into 38 model-ready features, compared regression models, tuned Random Forest, and deployed a FastAPI REST service with Pydantic validation.",
    metrics: [["4,998","Student records"],["38","Engineered features"],["0.878","Final R²"],["50","Search iterations"]],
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

Object.assign(projectDetails, {"graph": {"eyebrow": "GRAPH NEURAL NETWORKS", "title": "GraphScholar AI", "description": "Classifies research topics from citation networks using GCN, GAT and GraphSAGE, with ONNX inference and an interactive citation explorer.", "metrics": [["3", "Benchmark datasets"], ["81.05%", "PubMed GCN macro F1"], ["30.6 ms", "Cora GAT median latency"]], "steps": [["01", "Citation graph", ""], ["02", "GNN training", ""], ["03", "ONNX inference", ""], ["04", "Interactive explorer", ""]], "links": [["GitHub", "https://github.com/viraj0407/GraphScholar-AI"], ["Live project", "https://graphscholar-ai.onrender.com"]]}, "engine": {"eyebrow": "PREDICTIVE MAINTENANCE", "title": "EngineGuard AI", "description": "Estimates remaining useful life of turbofan engines and detects anomalous sensor patterns using NASA C-MAPSS FD001.", "metrics": [["100 + 100", "Train / test engines"], ["5-fold", "Grouped validation"], ["RUL", "Life estimation"]], "steps": [["01", "Sensor processing", ""], ["02", "Rolling features", ""], ["03", "RUL prediction", ""], ["04", "Early warning", ""]], "links": []}, "emotion": {"eyebrow": "DEEP LEARNING \u00b7 NLP", "title": "EmotiSense", "description": "Classifies text into six emotion categories using a bidirectional GRU neural network and a Streamlit interface.", "metrics": [["6", "Emotion classes"], ["300", "Embedding dimensions"]], "steps": [["01", "Text preprocessing", ""], ["02", "Embedding", ""], ["03", "BiGRU", ""], ["04", "Emotion prediction", ""]], "links": []}, "grocery": {"eyebrow": "FULL-STACK ENGINEERING", "title": "Wholesale Grocery Store", "description": "Built a grocery ordering platform with authentication, cart, checkout, wholesale pricing and administration.", "metrics": [["500+", "Products"], ["10+", "APIs"]], "steps": [["01", "Catalog", ""], ["02", "Authentication", ""], ["03", "Cart and checkout", ""], ["04", "Admin tools", ""]], "links": []}});
const caseData = {"graph": {"metrics": [["25,752", "Research nodes"], ["81.05%", "PubMed GCN macro F1"], ["3", "Datasets"]], "steps": [["01", "Citation datasets", "Cora, CiteSeer and PubMed node features and edges"], ["02", "Graph preparation", "Build graph tensors and dataset splits"], ["03", "GNN training", "Compare GCN, GAT, GraphSAGE and baselines"], ["04", "Inference service", "Export models to ONNX; serve via FastAPI"], ["05", "Web dashboard", "Classify nodes, explore citations and compare benchmarks"]], "url": "https://graphscholar-ai.onrender.com", "caps": ["Overview", "Citation explorer", "Model benchmarks", "CPU inference benchmarks"]}, "engine": {"metrics": [["12.4", "Test RMSE (cycles)"], ["9.5", "Test MAE (cycles)"], ["100", "Test engines"]], "steps": [["01", "NASA C-MAPSS", "Simulated turbofan sensor histories"], ["02", "Feature pipeline", "Rolling statistics, trends and engine age"], ["03", "Model layer", "XGBoost RUL regression and Isolation Forest alerts"], ["04", "Evaluation", "Engine-grouped five-fold validation; SHAP explanations"], ["05", "Streamlit dashboard", "Sensor trends, predictions and early warnings"]], "url": "https://engine-failure-prediction-jmt5bmpy3jqmuyhyx57gom.streamlit.app/", "caps": ["Monitoring overview", "Sensor trends", "Remaining useful life", "Grouped validation"]}, "mindwell": {"metrics": [["0.878", "Displayed test R\u00b2"], ["4,998", "Training records"]], "steps": [["01", "Student profile", "Lifestyle, study and social media inputs"], ["02", "Preprocessing", "Encode categories and transform numerical features"], ["03", "Random Forest", "Predict survey-based wellbeing score"], ["04", "FastAPI", "Validate inputs and return prediction"], ["05", "Web interface", "Display score and interpretation; not a clinical diagnosis"]], "url": "https://mindwell-ai-student-wellbeing-analytics.onrender.com/", "caps": ["Application overview", "Profile and prediction"]}, "emotion": {"metrics": [["6", "Emotion classes"], ["300", "Embedding dimensions"]], "steps": [["01", "Text input", "User enters a sentence"], ["02", "Tokenization", "Convert text to padded token sequences"], ["03", "Embedding", "300-dimensional token representation"], ["04", "BiGRU model", "Bidirectional sequence learning and classification"], ["05", "Streamlit interface", "Present predicted emotion"]], "url": "https://emotisense-ai-powered-emotion-detection-system-bhahrbhnfqwg2kw.streamlit.app/", "caps": ["Text analysis interface"]}, "hospital": {"metrics": [["120,000", "Admissions"], ["33", "Hospitals"], ["11.8%", "Displayed readmission rate"]], "steps": [["01", "Hospital CSVs", "Admissions, patient and hospital records"], ["02", "Data preparation", "Clean and validate records; derive operational features"], ["03", "Analytics", "EDA, statistical tests, capacity and billing analysis"], ["04", "Model layer", "Length-of-stay regression, readmission classification and clustering"], ["05", "Streamlit dashboard", "Interactive charts and executive summary"]], "url": "https://hospital-bottleneck-analysis.streamlit.app/", "caps": ["Exploratory analysis", "Readmission analysis", "Length of stay", "Financial analysis", "Executive summary"]}, "movie": {"metrics": [["4,799", "Movies"]], "steps": [["01", "Movie metadata", "Genres, keywords, cast, director and overview"], ["02", "Text features", "Combine metadata into content representations"], ["03", "Similarity engine", "Calculate content similarity between movies"], ["04", "Ranking", "Select top matching titles"], ["05", "Streamlit UI", "Display recommendations and similarity scores"]], "url": "https://movierecommendation-cznkdudvgrrrupgj9nzccg.streamlit.app/", "caps": ["Recommendation results"]}, "grocery": {"metrics": [["500+", "Products"], ["10+", "APIs"]], "steps": [["01", "Browser UI", "Browse catalog, cart and admin screens"], ["02", "Express API", "Handle requests and authentication"], ["03", "Business logic", "Retail and wholesale pricing, checkout"], ["04", "MongoDB", "Persist products, users and orders"], ["05", "Response", "Return catalog and order results"]], "url": null, "caps": []}};
function openProject(key) {
  const project = projectDetails[key];
  if (!project) return;
  const detail = caseData[key];
  project.metrics = detail.metrics; project.steps = detail.steps;
  if(detail.url) project.links = [...project.links.filter(([label])=>!label.toLowerCase().includes('live')), ['Live demo',detail.url]];
  document.getElementById('modalArchitecture').src = `assets/projects/${key}-architecture.svg`;
  document.getElementById('modalGallery').innerHTML = detail.caps.map((caption,i)=>`<figure><a href="assets/projects/${key}-${i+1}.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/projects/${key}-${i+1}.webp" alt="${caption}"></a><figcaption>${caption}</figcaption></figure>`).join('');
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
  lastFocused = document.activeElement;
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
  lastFocused?.focus();
}
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!modalBackdrop.hidden) closeModal();
    else { navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); }
  }
  if (event.key === "Tab" && !modalBackdrop.hidden) {
    const items = [...modalBackdrop.querySelectorAll('button:not([disabled]), a[href], input, textarea, [tabindex="0"]')];
    if (!items.length) return;
    if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
  }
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
// Smooth progressive enhancement: reveal content only when JS is available.
document.documentElement.classList.add("js-ready");
// Pause project videos when they leave the viewport.
if ("IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting}) => { if (!isIntersecting) target.pause(); });
  });
  document.querySelectorAll(".project-preview video").forEach(video => videoObserver.observe(video));
}
// Indicate the current section in the navigation.
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.querySelectorAll("a").forEach(link => {
        if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      });
    });
  }, {rootMargin:"-20% 0px -65% 0px"});
  document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
}
