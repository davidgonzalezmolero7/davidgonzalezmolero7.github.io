const translations = {
  en: {
    "nav.about": "About",
    "nav.experience": "Research",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.badge": "M.Sc. in Quantum Computing @ UAM · Madrid, Spain",
    "hero.subtitle": "Physicist & Quantum Computing Researcher — bridging quantum algorithms, error mitigation & correction, and scientific computing.",
    "hero.desc": "Currently pursuing my M.Sc. in Quantum Computing at Universidad Autónoma de Madrid (UAM), with a B.Sc. in Physics from the University of Alicante. Focused on Hamiltonian simulation on real quantum hardware, stabilizer codes, quantum PDEs, and combinatorial optimization.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaContact": "Get in Touch",
    "hero.m1": "IBM Heron r2 Hardware Scale",
    "hero.m2": "B.Sc. Thesis in QEC (Sobresaliente)",
    "hero.m3": "M.Sc. Quantum · B.Sc. Physics",

    "about.tag": "Profile",
    "about.title": "About Me & Research Focus",
    "about.p1": "I am a Physics graduate from the <strong>University of Alicante (UA)</strong> currently pursuing a <strong>Master's Degree in Quantum Computing at Universidad Autónoma de Madrid (UAM)</strong>. My profile bridges theoretical and computational physics with hands-on quantum software engineering.",
    "about.p2": "I have worked on noise modeling, stabilizer circuits, and error mitigation on utility-scale IBM Heron r2 processors, as well as experimental materials characterization in high-vacuum environments. I am equally motivated by <strong>predoctoral research</strong> and <strong>applied R&amp;D roles in the quantum industry</strong>.",
    "about.i1t": "Error Correction & Mitigation",
    "about.i1d": "Stabilizer codes, syndrome extraction, density-matrix noise modeling, ZNE & TREX benchmarking.",
    "about.i2t": "Quantum Simulation & PDEs",
    "about.i2d": "Hamiltonian evolution, Gross–Pitaevskii equation, and Quantum Fourier Analysis for Schrödinger-type PDEs.",
    "about.i3t": "Quantum Optimization",
    "about.i3d": "Variational algorithms, quantum annealing, and real-world combinatorial optimization problems.",
    "about.i4t": "Computational & Lab Physics",
    "about.i4d": "Monte Carlo integration, nonlinear dynamics, and high-vacuum / SEM experimental characterization.",

    "exp.tag": "Research & Experience",
    "exp.title": "Academic Research, Lab & Hackathons",
    "exp.tfm.date": "2026 – Present",
    "exp.tfm.badge": "Master's Thesis (TFM)",
    "exp.tfm.title": "Quantum Fourier Analysis for Gross–Pitaevskii & Schrödinger-Type PDEs",
    "exp.tfm.desc": "Applying the Gross–Pitaevskii equation within the framework of <em>Quantum Fourier analysis for multivariate functions and applications to a class of Schrödinger-type partial differential equations</em>. Exploring quantum spectral methods for nonlinear wave dynamics.",
    "exp.hack.badge": "Hackathon · Track 3 Advanced",
    "exp.hack.title": "Qiskit Fall Fest Madrid 2026 — BasQ × IBM Quantum",
    "exp.hack.desc": "Led the implementation of quantum error mitigation (ZNE and TREX) while collaborating across the full Hamiltonian simulation pipeline for the Transverse-Field Ising Model (Trotter evolution &amp; Kicked Ising up to 100 qubits). Benchmarked hardware outputs against exact and free-fermion classical references to build a reliability traffic-light classifier.",
    "exp.tfg.badge": "B.Sc. Thesis · 9.1/10 (Sobresaliente)",
    "exp.tfg.title": "Bachelor's Thesis (TFG) — Quantum Error Correction",
    "exp.tfg.org": "Universidad de Alicante · Advisor: Prof. Joaquín Fernández Rossier",
    "exp.tfg.desc": "Simulated and analyzed bit/phase-flip repetition codes and the 9-qubit Shor code in Qiskit. Designed syndrome detection and extraction circuits, and evaluated code performance via noise modeling, density matrices, and quantum state tomography.",
    "exp.iuma.badge": "Research Internship",
    "exp.iuma.title": "Laboratory Research Internship — Nanotube Electronic Contacts",
    "exp.iuma.desc": "Investigated electronic contacts between nanotubes in an experimental condensed-matter setting. Operated advanced scientific instrumentation under high-vacuum conditions and performed morphological characterization via Scanning Electron Microscopy (SEM).",
    "exp.viewRepo": "View Repository →",
    "exp.viewCode": "View Code →",

    "proj.tag": "Selected Work",
    "proj.title": "Featured Projects",
    "proj.filterAll": "All",
    "proj.filterQuantum": "Quantum Computing",
    "proj.filterPhysics": "Computational Physics",
    "proj.p1.tag": "Flagship · IBM Quantum Hardware",
    "proj.p1.title": "Quantum Reliability Traffic Light (Fiabilidad-cuantica)",
    "proj.p1.desc": "Benchmarked Transverse-Field Ising simulations (Trotter evolution &amp; 25–100 qubit Kicked Ising) on IBM Heron r2 chips (<code>ibm_kingston</code>, <code>ibm_fez</code>). Implemented ZNE and TREX error mitigation and quantified hidden systematic bias vs. classical exact/free-fermion references.",
    "proj.p2.tag": "B.Sc. Thesis · QEC",
    "proj.p2.title": "Quantum Error Correction & Algorithms",
    "proj.p2.desc": "Implementation of bit/phase-flip repetition codes, the 9-qubit Shor code, syndrome extraction circuits, density-matrix noise modeling, and quantum state tomography in Qiskit.",
    "proj.p3.tag": "M.Sc. UAM · Quantum Circuits",
    "proj.p3.title": "Quantum Circuits Laboratory (UAM)",
    "proj.p3.desc": "Three complete M.Sc. lab suites in Qiskit and PennyLane: gate conjugation identities, Deutsch/Deutsch–Jozsa/Bernstein–Vazirani, QPE, QFT arithmetic &amp; Shor building blocks, and GHZ states executed on real IBM Quantum hardware.",
    "proj.p4.tag": "Computational Physics",
    "proj.p4.title": "Monte Carlo Numerical Integration",
    "proj.p4.desc": "Stochastic numerical integration methods and convergence analysis developed for computational physics coursework.",
    "proj.p5.tag": "Nonlinear Dynamics",
    "proj.p5.title": "Double Pendulum & Chaos Simulation",
    "proj.p5.desc": "Numerical integration of coupled equations of motion for a double pendulum, exploring sensitivity to initial conditions and chaotic trajectories.",
    "proj.p6.tag": "Classical & EM Physics",
    "proj.p6.title": "Coupled Oscillators & Electromagnetic Loops",
    "proj.p6.desc": "Numerical simulations of normal modes in coupled harmonic spring systems and spatial magnetic field modeling for current loops.",

    "edu.tag": "Background",
    "edu.title": "Education & Specialized Training",
    "edu.uam.date": "2026 – Present",
    "edu.uam.title": "M.Sc. in Quantum Computing",
    "edu.uam.desc": "Specialization in quantum software, quantum algorithms, and quantum information theory. Current M.Sc. thesis on Gross–Pitaevskii / Quantum Fourier Analysis for Schrödinger-type PDEs.",
    "edu.ua.title": "B.Sc. in Physics",
    "edu.ua.desc": "Focused on computational physics and advanced quantum mechanics. Key grades: Programming (9.8/10), Linear Geometry (9.5/10), Computational Chemistry (9.5/10), Advanced Quantum Physics (8.0/10).",
    "edu.inProgress": "In Progress",

    "skills.tag": "Toolkit",
    "skills.title": "Technical Stack & Languages",
    "skills.g1": "Quantum Computing",
    "skills.g2": "Programming & Scientific Computing",
    "skills.g3": "Research & Engineering",
    "skills.g4": "Languages",
    "skills.es": "Spanish / Valencian",
    "skills.native": "Native",
    "skills.en": "English",
    "skills.b2": "Professional Proficiency (B2 Oxford)",

    "contact.tag": "Contact",
    "contact.title": "Let's Connect",
    "contact.desc": "Open to research collaborations, predoctoral opportunities, and quantum computing / scientific software internships in Madrid or internationally.",
    "footer.note": "Madrid, Spain · Quantum Computing & Physics"
  },
  es: {
    "nav.about": "Sobre mí",
    "nav.experience": "Investigación",
    "nav.projects": "Proyectos",
    "nav.education": "Formación",
    "nav.skills": "Competencias",
    "nav.contact": "Contacto",

    "hero.badge": "Máster en Computación Cuántica @ UAM · Madrid, España",
    "hero.subtitle": "Físico e investigador en Computación Cuántica — conectando algoritmos cuánticos, mitigación y corrección de errores, y física computacional.",
    "hero.desc": "Actualmente curso el Máster en Computación Cuántica en la Universidad Autónoma de Madrid (UAM), tras graduarme en Física por la Universidad de Alicante. Enfocado en simulación hamiltoniana en hardware cuántico real, códigos estabilizadores, EDPs cuánticas y optimización combinatoria.",
    "hero.ctaProjects": "Ver Proyectos",
    "hero.ctaContact": "Contactar",
    "hero.m1": "Escala en Hardware IBM Heron r2",
    "hero.m2": "TFG en QEC (Sobresaliente)",
    "hero.m3": "Máster Cuántica · Grado Física",

    "about.tag": "Perfil",
    "about.title": "Sobre mí y Líneas de Interés",
    "about.p1": "Soy graduado en Física por la <strong>Universidad de Alicante (UA)</strong> y actualmente curso el <strong>Máster en Computación Cuántica en la Universidad Autónoma de Madrid (UAM)</strong>. Mi perfil combina física teórica y computacional con desarrollo de software cuántico.",
    "about.p2": "Tengo experiencia en modelado de ruido, circuitos estabilizadores y mitigación de errores en procesadores IBM Heron r2, así como en caracterización experimental de materiales en alto vacío. Me orientan tanto la <strong>investigación predoctoral</strong> como roles de <strong>I+D aplicado en la industria cuántica</strong>.",
    "about.i1t": "Corrección y Mitigación de Errores",
    "about.i1d": "Códigos estabilizadores, extracción de síndromes, modelado con matrices de densidad y evaluación de ZNE y TREX.",
    "about.i2t": "Simulación Cuántica y EDPs",
    "about.i2d": "Evolución hamiltoniana, ecuación de Gross-Pitaevskii y Quantum Fourier Analysis para EDPs tipo Schrödinger.",
    "about.i3t": "Optimización Cuántica",
    "about.i3d": "Algoritmos variacionales, quantum annealing y problemas reales de optimización combinatoria.",
    "about.i4t": "Física Computacional y Experimental",
    "about.i4d": "Integración de Monte Carlo, dinámica no lineal y caracterización experimental en alto vacío / SEM.",

    "exp.tag": "Investigación y Experiencia",
    "exp.title": "Investigación Académica, Laboratorio y Hackathons",
    "exp.tfm.date": "2026 – Presente",
    "exp.tfm.badge": "Trabajo Fin de Máster (TFM)",
    "exp.tfm.title": "Quantum Fourier Analysis aplicado a Gross-Pitaevskii y EDPs tipo Schrödinger",
    "exp.tfm.desc": "Aplicación de la ecuación de Gross-Pitaevskii en el marco de <em>Quantum Fourier analysis for multivariate functions and applications to a class of Schrödinger-type partial differential equations</em>. Exploración de métodos espectrales cuánticos para dinámica ondulatoria no lineal.",
    "exp.hack.badge": "Hackathon · Track 3 Avanzado",
    "exp.hack.title": "Qiskit Fall Fest Madrid 2026 — BasQ × IBM Quantum",
    "exp.hack.desc": "Responsable principal de la implementación de mitigación de errores cuánticos (ZNE y TREX), colaborando además en todo el flujo de simulación hamiltoniana del modelo de Ising en campo transverso (evolución de Trotter y Kicked Ising hasta 100 cúbits) en procesadores IBM Heron r2 frente a referencias clásicas exactas y de fermiones libres.",
    "exp.tfg.badge": "TFG · 9.1/10 (Sobresaliente)",
    "exp.tfg.title": "Trabajo Fin de Grado (TFG) — Quantum Error Correction",
    "exp.tfg.org": "Universidad de Alicante · Tutor: Prof. Joaquín Fernández Rossier",
    "exp.tfg.desc": "Simulación y análisis de códigos de repetición (bit/phase-flip) y del código de Shor de 9 cúbits en Qiskit. Implementación de circuitos de detección y extracción de síndromes, modelado de ruido, matrices de densidad y tomografía de estados.",
    "exp.iuma.badge": "Prácticas de Investigación",
    "exp.iuma.title": "Prácticas de Laboratorio — Contacto Electrónico entre Nanotubos",
    "exp.iuma.desc": "Investigación experimental sobre contacto electrónico entre nanotubos. Operación de instrumentación científica avanzada en entornos de alto vacío y caracterización morfológica mediante microscopía electrónica de barrido (SEM).",
    "exp.viewRepo": "Ver Repositorio →",
    "exp.viewCode": "Ver Código →",

    "proj.tag": "Trabajos Destacados",
    "proj.title": "Proyectos Seleccionados",
    "proj.filterAll": "Todos",
    "proj.filterQuantum": "Computación Cuántica",
    "proj.filterPhysics": "Física Computacional",
    "proj.p1.tag": "Destacado · Hardware IBM Quantum",
    "proj.p1.title": "Semáforo de Fiabilidad Cuántica (Fiabilidad-cuantica)",
    "proj.p1.desc": "Benchmark de simulaciones del modelo de Ising en campo transverso (Trotter y Kicked Ising de 25 a 100 cúbits) en chips IBM Heron r2 (<code>ibm_kingston</code>, <code>ibm_fez</code>). Implementación de mitigación ZNE y TREX cuantificando sesgos sistemáticos frente a referencias clásicas.",
    "proj.p2.tag": "TFG · Corrección de Errores",
    "proj.p2.title": "Corrección Cuántica de Errores y Algoritmos",
    "proj.p2.desc": "Implementación de códigos de repetición (bit/phase-flip), código de Shor de 9 cúbits, extracción de síndromes, modelado de ruido con matrices de densidad y tomografía de estados en Qiskit.",
    "proj.p3.tag": "Máster UAM · Circuitos Cuánticos",
    "proj.p3.title": "Laboratorio de Circuitos Cuánticos (UAM)",
    "proj.p3.desc": "Tres prácticas completas del Máster en Qiskit y PennyLane: identidades de conjugación, Deutsch/Deutsch–Jozsa/Bernstein–Vazirani, QPE, aritmética con QFT, bloques de Shor y estados GHZ en hardware real de IBM Quantum.",
    "proj.p4.tag": "Física Computacional",
    "proj.p4.title": "Integración Numérica por Monte Carlo",
    "proj.p4.desc": "Métodos estocásticos de integración numérica y análisis de convergencia desarrollados en la carrera de Física.",
    "proj.p5.tag": "Dinámica No Lineal",
    "proj.p5.title": "Simulación de Péndulo Doble y Caos",
    "proj.p5.desc": "Integración numérica de ecuaciones de movimiento acopladas para un péndulo doble, analizando sensibilidad a condiciones iniciales y trayectorias caóticas.",
    "proj.p6.tag": "Mecánica Clásica y Electromagnetismo",
    "proj.p6.title": "Osciladores Acoplados y Espiras Electromagnéticas",
    "proj.p6.desc": "Simulaciones numéricas de modos normales en sistemas de muelles acoplados y modelado de campos magnéticos generados por espiras de corriente.",

    "edu.tag": "Formación",
    "edu.title": "Educación y Formación Especializada",
    "edu.uam.date": "2026 – Presente",
    "edu.uam.title": "Máster en Computación Cuántica",
    "edu.uam.desc": "Especialización en software cuántico, algoritmos y teoría de la información cuántica. TFM actual sobre ecuación de Gross-Pitaevskii y Quantum Fourier Analysis para EDPs tipo Schrödinger.",
    "edu.ua.title": "Grado en Física",
    "edu.ua.desc": "Orientado a física computacional y mecánica cuántica avanzada. Asignaturas clave: Programación (9.8/10), Geometría Lineal (9.5/10), Química Computacional (9.5/10), Física Cuántica Avanzada (8.0/10).",
    "edu.inProgress": "En progreso",

    "skills.tag": "Herramientas",
    "skills.title": "Stack Técnico e Idiomas",
    "skills.g1": "Computación Cuántica",
    "skills.g2": "Programación y Cálculo Científico",
    "skills.g3": "Investigación e Ingeniería",
    "skills.g4": "Idiomas",
    "skills.es": "Castellano / Valenciano",
    "skills.native": "Nativo",
    "skills.en": "Inglés",
    "skills.b2": "Competencia profesional (B2 Oxford)",

    "contact.tag": "Contacto",
    "contact.title": "Hablemos",
    "contact.desc": "Abierto a colaboraciones de investigación, oportunidades predoctorales y prácticas en computación cuántica o software científico en Madrid o a nivel internacional.",
    "footer.note": "Madrid, España · Computación Cuántica y Física"
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("portfolio_lang", lang);
  } catch (_) {}
}

// Initialize language
const savedLang = (() => {
  try {
    return localStorage.getItem("portfolio_lang");
  } catch (_) {
    return null;
  }
})();
setLanguage(savedLang === "es" ? "es" : "en");

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// Mobile nav toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Subtle quantum nodal canvas background
(function initQuantumCanvas() {
  const canvas = document.getElementById("quantum-bg");
  if (!canvas) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let nodes = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(48, Math.max(22, Math.floor((w * h) / 36000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.8
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduced) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(103, 232, 249, 0.35)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 145) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!reduced) {
      requestAnimationFrame(draw);
    }
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
})();
