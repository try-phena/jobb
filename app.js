const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

if (localStorage.getItem("darkMode") === "true") {
  document.documentElement.classList.add("dark");
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("darkMode", isDark);
}

const scrollBtn = document.getElementById("scroll-top-btn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollBtn.classList.add("visible");
  } else {
    scrollBtn.classList.remove("visible");
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-target"));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll(".stat-num")
  .forEach((el) => statObserver.observe(el));

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute("data-width");
        setTimeout(() => {
          fill.style.width = width;
        }, 100);
        barObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.3 },
);

document.querySelectorAll(".salary_bar_fill").forEach((bar) => {
  bar.style.width = "0";
  barObserver.observe(bar);
});

function toggleFaq(btn) {
  const item = btn.closest(".faq_item");
  const answer = item.querySelector(".faq_answer");
  const isOpen = item.classList.contains("open");

  document.querySelectorAll(".faq_item.open").forEach((openItem) => {
    openItem.classList.remove("open");
    openItem.querySelector(".faq_answer").classList.remove("open");
  });

  if (!isOpen) {
    item.classList.add("open");
    answer.classList.add("open");
  }
}

function subscribeNewsletter() {
  const emailInput = document.getElementById("newsletter-email");
  const email = emailInput.value.trim();

  if (!email || !email.includes("@")) {
    emailInput.style.borderColor = "#e63946";
    showToast("⚠️ Please enter a valid email address.");
    setTimeout(() => {
      emailInput.style.borderColor = "";
    }, 2000);
    return;
  }

  emailInput.value = "";
  emailInput.style.borderColor = "";
  showToast("🎉 Subscribed! You'll receive job alerts soon.");
}

const notifications = [];

function addNotification(message) {
  notifications.unshift(message);
  const bell = document.getElementById("notif-bell");
  const count = document.getElementById("notif-count");
  bell.classList.remove("hidden");
  count.textContent = notifications.length;
  renderNotifications();
}

function renderNotifications() {
  const list = document.getElementById("notif-list");
  if (notifications.length === 0) {
    list.innerHTML = `<div class="notif-empty">No notifications yet.</div>`;
    return;
  }
  list.innerHTML = notifications
    .map((n) => `<div class="notif-item">${n}</div>`)
    .join("");
}

function toggleNotifPanel() {
  const panel = document.getElementById("notif-panel");
  panel.classList.toggle("hidden");
}

let uploadedCv = null;

function handleCvUpload(input) {
  const file = input.files[0];
  if (!file) return;

  const allowedTypes = [".pdf", ".doc", ".docx"];
  const fileName = file.name.toLowerCase();
  const isValidType = allowedTypes.some((type) => fileName.endsWith(type));

  if (!isValidType) {
    showToast("⚠️ Please upload a PDF, DOC, or DOCX file.");
    input.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showToast("⚠️ File size must be less than 5MB.");
    input.value = "";
    return;
  }

  uploadedCv = { name: file.name, size: file.size, type: file.type };
  document.getElementById("cv-preview").style.display = "flex";
  document.getElementById("cv-file-name").textContent = file.name;
  showToast("✅ CV uploaded successfully!");
}

function removeCv(event) {
  if (event) event.stopPropagation();
  document.getElementById("reg-cv").value = "";
  document.getElementById("cv-preview").style.display = "none";
  uploadedCv = null;
}

let currentUser = null;

const savedUser = localStorage.getItem("careerUser");
if (savedUser) {
  try {
    currentUser = JSON.parse(savedUser);
  } catch (e) {
    localStorage.removeItem("careerUser");
  }
}

let savedJobs = JSON.parse(localStorage.getItem("savedJobs") || "[]");
let applications = JSON.parse(localStorage.getItem("applications") || "[]");

function saveData() {
  if (currentUser)
    localStorage.setItem("careerUser", JSON.stringify(currentUser));
  localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  localStorage.setItem("applications", JSON.stringify(applications));
}
function nextStep(step) {
  if (step === 2) {
    const f = document.getElementById("reg-firstname").value.trim();
    const l = document.getElementById("reg-lastname").value.trim();
    const e = document.getElementById("reg-email").value.trim();
    if (!f || !l || !e) {
      highlightEmpty(["reg-firstname", "reg-lastname", "reg-email"]);
      showToast("⚠️ Please fill in all required fields.");
      return;
    }
    if (!e.includes("@") || !e.includes(".")) {
      document.getElementById("reg-email").style.borderColor = "#e63946";
      showToast("⚠️ Please enter a valid email address.");
      return;
    }
  }
  if (step === 3) {
    const edu = document.getElementById("reg-education").value;
    const course = document.getElementById("reg-course").value.trim();
    if (!edu || !course) {
      highlightEmpty(["reg-education", "reg-course"]);
      showToast("⚠️ Please fill in all required fields.");
      return;
    }
  }

  document
    .querySelectorAll(".modal-step")
    .forEach((s) => s.classList.add("hidden"));
  document.getElementById(`step-${step}`).classList.remove("hidden");

  document.querySelectorAll(".step-dot").forEach((d, i) => {
    d.classList.remove("active", "done");
    if (i + 1 < step) d.classList.add("done");
    if (i + 1 === step) d.classList.add("active");
  });
  document.querySelectorAll(".step-line").forEach((l, i) => {
    l.classList.toggle("done", i + 1 < step);
  });
}

function highlightEmpty(ids) {
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (!el.value.trim()) {
      el.style.borderColor = "#e63946";
      el.addEventListener(
        "input",
        () => {
          el.style.borderColor = "";
        },
        { once: true },
      );
    }
  });
}

function completeRegistration() {
  const skills = document.getElementById("reg-skills").value.trim();
  const category = document.getElementById("reg-category").value;
  if (!skills || !category) {
    highlightEmpty(["reg-skills", "reg-category"]);
    showToast("⚠️ Please fill in all required fields.");
    return;
  }

  currentUser = {
    firstName: document.getElementById("reg-firstname").value.trim(),
    lastName: document.getElementById("reg-lastname").value.trim(),
    email: document.getElementById("reg-email").value.trim(),
    phone: document.getElementById("reg-phone").value.trim(),
    location: document.getElementById("reg-location").value.trim(),
    education: document.getElementById("reg-education").value,
    school: document.getElementById("reg-school").value.trim(),
    course: document.getElementById("reg-course").value.trim(),
    gradYear: document.getElementById("reg-gradyear").value,
    grade: document.getElementById("reg-grade").value,
    skills: document
      .getElementById("reg-skills")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    category,
    jobType: document.getElementById("reg-jobtype").value,
    experience: document.getElementById("reg-experience").value,
    bio: document.getElementById("reg-bio").value.trim(),
    cv: uploadedCv,
    registeredAt: new Date().toISOString(),
  };

  localStorage.setItem("careerUser", JSON.stringify(currentUser));

  document
    .querySelectorAll(".modal-step")
    .forEach((s) => s.classList.add("hidden"));
  document.getElementById("step-success").classList.remove("hidden");
  document.querySelector(".modal-steps-indicator").style.display = "none";

  launchConfetti();

  setTimeout(() => {
    addNotification(
      `👋 Welcome, <strong>${currentUser.firstName}</strong>! Your profile is ready. Start browsing jobs.`,
    );
    addNotification(
      `🎯 We found <strong>${getMatchedJobs(currentUser).length}</strong> jobs matching your profile.`,
    );
  }, 1500);
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("careerUser");
  showToast("👋 You have been logged out.");
}

function openModal(id) {
  if (id === "register-modal") {
    resetRegisterModal();
  }
  if (id === "salary-modal") {
    document.getElementById("salary-result").style.display = "none";
    if (currentUser) {
      const catEl = document.getElementById("sal-category");
      const expEl = document.getElementById("sal-experience");
      if (catEl && currentUser.category) catEl.value = currentUser.category;
      if (expEl && currentUser.experience) expEl.value = currentUser.experience;
      setTimeout(() => calculateSalary(), 100);
    }
  }
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "";
}

function closeModalOutside(event, id) {
  if (event.target.id === id) closeModal(id);
}

function resetRegisterModal() {
  document
    .querySelectorAll(".modal-step")
    .forEach((s) => s.classList.add("hidden"));
  const step1 = document.getElementById("step-1");
  if (step1) step1.classList.remove("hidden");

  const indicator = document.querySelector(".modal-steps-indicator");
  if (indicator) indicator.style.display = "";

  document.querySelectorAll(".step-dot").forEach((d, i) => {
    d.classList.remove("active", "done");
    if (i === 0) d.classList.add("active");
  });
  document
    .querySelectorAll(".step-line")
    .forEach((l) => l.classList.remove("done"));

  const fields = [
    "reg-firstname",
    "reg-lastname",
    "reg-email",
    "reg-phone",
    "reg-location",
    "reg-school",
    "reg-course",
    "reg-gradyear",
    "reg-certs",
    "reg-skills",
    "reg-bio",
  ];
  fields.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.value = "";
      el.style.borderColor = "";
    }
  });
  [
    "reg-education",
    "reg-grade",
    "reg-category",
    "reg-jobtype",
    "reg-experience",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.selectedIndex = 0;
  });
  removeCv(null);
}

function openPage(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
  if (id === "browse-jobs-page") {
    updateNavBadges();
    showSkeletons("jobs-grid", 6);
    setTimeout(renderJobsGrid, 400);
  }
  if (id === "saved-jobs-page") renderSavedJobs();
  if (id === "tracker-page") renderTracker();
}

function closePage(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow = "";
}

let toastQueue = [];
let toastActive = false;

function showToast(message) {
  toastQueue.push(message);
  if (!toastActive) processToastQueue();
}

function processToastQueue() {
  if (toastQueue.length === 0) {
    toastActive = false;
    return;
  }
  toastActive = true;
  const message = toastQueue.shift();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0) translateX(-50%)";
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px) translateX(-50%)";
    setTimeout(() => {
      toast.remove();
      processToastQueue();
    }, 300);
  }, 2800);
}

const jobsData = [
  {
    id: 1,
    company: "Figma",
    logo: "assets/figma.jpg",
    location: "USA",
    title: "Senior Product Engineer",
    description:
      "Lead the development of innovative product solutions, identify risks, troubleshoot complex issues, and deliver timely solutions.",
    positions: 12,
    type: "Full Time",
    salary: "$145,000",
    salaryNum: 145000,
    verified: true,
    category: "Technology",
    tags: ["React", "TypeScript", "Node.js"],
    posted: "2 days ago",
    requirements: [
      "5+ years of experience",
      "Strong TypeScript skills",
      "Experience with design systems",
      "Team leadership experience",
    ],
    responsibilities: [
      "Lead cross-functional engineering teams",
      "Architect scalable product solutions",
      "Code review and mentorship",
      "Collaborate with design & product teams",
    ],
  },
  {
    id: 2,
    company: "LinkedIn",
    logo: "assets/linkedin.jpg",
    location: "Germany",
    title: "Digital Marketing Specialist",
    description:
      "Develop and execute digital campaigns, manage SEO strategies, and analyze performance metrics to improve engagement.",
    positions: 5,
    type: "Part Time",
    salary: "$60,000",
    salaryNum: 60000,
    verified: true,
    category: "Marketing",
    tags: ["SEO", "Google Ads", "Analytics"],
    posted: "1 week ago",
    requirements: [
      "3+ years in digital marketing",
      "Google Analytics certified",
      "Strong copywriting skills",
      "Experience with paid campaigns",
    ],
    responsibilities: [
      "Plan and execute digital campaigns",
      "Manage SEO and content strategy",
      "Report on KPIs and performance",
      "A/B test landing pages",
    ],
  },
  {
    id: 3,
    company: "Amazon",
    logo: "assets/amazon1.jpg",
    location: "Dubai",
    title: "Product Manager",
    description:
      "Analyze product performance metrics and translate business needs into detailed product requirements and user stories.",
    positions: 8,
    type: "Full Time",
    salary: "$95,000",
    salaryNum: 95000,
    verified: true,
    category: "Admin",
    tags: ["Agile", "Roadmapping", "Stakeholder Mgmt"],
    posted: "3 days ago",
    requirements: [
      "4+ years in product management",
      "Strong analytical mindset",
      "Excellent communication skills",
      "Experience with agile teams",
    ],
    responsibilities: [
      "Define product vision and strategy",
      "Work with engineering on specs",
      "Prioritize backlog and roadmap",
      "Gather and analyze user feedback",
    ],
  },
  {
    id: 4,
    company: "Microsoft",
    logo: "assets/microsoft.jpg",
    location: "USA",
    title: "Supply Chain Manager",
    description:
      "Oversee procurement, logistics strategies, and supplier negotiations to ensure operational efficiency.",
    positions: 4,
    type: "Full Time",
    salary: "$110,000",
    salaryNum: 110000,
    verified: true,
    category: "Logistics",
    tags: ["SAP", "Procurement", "Logistics"],
    posted: "5 days ago",
    requirements: [
      "6+ years in supply chain",
      "ERP system experience",
      "Strong negotiation skills",
      "Bachelor's in Business or Engineering",
    ],
    responsibilities: [
      "Manage vendor relationships",
      "Optimize logistics processes",
      "Monitor inventory levels",
      "Lead procurement negotiations",
    ],
  },
  {
    id: 5,
    company: "Google",
    logo: "assets/google.jpg",
    location: "Ghana",
    title: "Full Stack Developer",
    description:
      "Develop scalable web applications, maintain backend services, and collaborate with design teams.",
    positions: 7,
    type: "Full Time",
    salary: "$100,000",
    salaryNum: 100000,
    verified: true,
    category: "Technology",
    tags: ["Python", "React", "GCP"],
    posted: "Today",
    requirements: [
      "3+ years full-stack experience",
      "Proficient in React & Node.js",
      "Experience with cloud platforms",
      "Strong problem-solving skills",
    ],
    responsibilities: [
      "Build and maintain web applications",
      "Design REST APIs",
      "Collaborate with UI/UX teams",
      "Write unit and integration tests",
    ],
  },
  {
    id: 6,
    company: "X (Twitter)",
    logo: "assets/x.jpg",
    location: "USA",
    title: "Sales Manager",
    description:
      "Oversee sales operations, mentor team members, and expand market opportunities across new regions.",
    positions: 2,
    type: "Part Time",
    salary: "$50,000",
    salaryNum: 50000,
    category: "Sales",
    tags: ["CRM", "B2B Sales", "Team Leadership"],
    posted: "1 week ago",
    requirements: [
      "5+ years in sales",
      "Proven track record of hitting targets",
      "Strong communication skills",
      "Experience with CRM tools",
    ],
    responsibilities: [
      "Manage and mentor the sales team",
      "Develop sales strategies",
      "Identify new market opportunities",
      "Report on revenue pipeline",
    ],
  },
  {
    id: 7,
    company: "Figma",
    logo: "assets/figma.jpg",
    location: "Remote",
    title: "UX/UI Designer",
    description:
      "Create intuitive user interfaces and seamless user experiences for web and mobile applications.",
    positions: 3,
    type: "Remote",
    salary: "$85,000",
    salaryNum: 85000,
    verified: true,
    category: "Design",
    tags: ["Figma", "Prototyping", "User Research"],
    posted: "Today",
    requirements: [
      "3+ years UX/UI experience",
      "Figma expert",
      "Strong portfolio required",
      "Experience with design systems",
    ],
    responsibilities: [
      "Create wireframes and prototypes",
      "Conduct user research",
      "Design and maintain design system",
      "Collaborate with engineers",
    ],
  },
  {
    id: 8,
    company: "LinkedIn",
    logo: "assets/linkedin.jpg",
    location: "UK",
    title: "Data Analyst",
    description:
      "Transform complex data into actionable insights that drive business decisions across the organization.",
    positions: 6,
    type: "Full Time",
    salary: "$78,000",
    salaryNum: 78000,
    verified: true,
    category: "Finance",
    tags: ["Python", "SQL", "Power BI"],
    posted: "3 days ago",
    requirements: [
      "2+ years in data analysis",
      "Proficient in SQL and Python",
      "Experience with BI tools",
      "Strong storytelling with data",
    ],
    responsibilities: [
      "Analyze business data and trends",
      "Build dashboards and reports",
      "Present insights to stakeholders",
      "Work with data engineering teams",
    ],
  },
  {
    id: 9,
    company: "SIC",
    logo: "assets/sic.jpg",
    location: "USA",
    title: "HR Business Partner",
    description:
      "Partner with business leaders to implement HR strategies, manage talent programs, and foster a positive culture.",
    positions: 2,
    type: "Full Time",
    salary: "$88,000",
    salaryNum: 88000,
    category: "Admin",
    tags: ["Talent Management", "HR Strategy", "Employee Relations"],
    posted: "4 days ago",
    requirements: [
      "4+ years HR experience",
      "Strong interpersonal skills",
      "Experience with HRIS systems",
      "Bachelor's in HR or Business",
    ],
    responsibilities: [
      "Partner with department heads",
      "Manage performance review cycles",
      "Handle employee relations matters",
      "Lead talent acquisition efforts",
    ],
  },
  {
    id: 10,
    company: "Dee's Artwork",
    logo: "assets/dee.jpg",
    location: "Ghana",
    title: "Graphic Designer",
    description:
      "Create compelling visual content for digital and print media that aligns with brand guidelines.",
    positions: 4,
    type: "Internship",
    salary: "$30,000",
    salaryNum: 30000,
    verified: true,
    category: "Design",
    tags: ["Illustrator", "Photoshop", "Branding"],
    posted: "2 days ago",
    requirements: [
      "Strong portfolio",
      "Proficiency in Adobe Suite",
      "Good eye for typography",
      "Open to feedback",
    ],
    responsibilities: [
      "Design marketing materials",
      "Maintain brand consistency",
      "Create social media graphics",
      "Collaborate with marketing team",
    ],
  },
  {
    id: 11,
    company: "AWS",
    logo: "assets/aws.jpg",
    location: "USA",
    title: "Cloud Solutions Architect",
    description:
      "Design and implement scalable cloud infrastructure solutions for enterprise clients on Azure.",
    positions: 5,
    type: "Full Time",
    salary: "$160,000",
    salaryNum: 160000,
    verified: true,
    category: "Technology",
    tags: ["Azure", "Terraform", "Kubernetes"],
    posted: "Today",
    requirements: [
      "7+ years in cloud/infrastructure",
      "Azure certifications preferred",
      "Strong IaC experience",
      "Experience with enterprise clients",
    ],
    responsibilities: [
      "Architect cloud solutions",
      "Lead technical workshops",
      "Guide clients on best practices",
      "Oversee cloud migrations",
    ],
  },
  {
    id: 12,
    company: "X (Twitter)",
    logo: "assets/x.jpg",
    location: "Remote",
    title: "Content Strategist",
    description:
      "Develop and manage a comprehensive content strategy that drives engagement and brand awareness.",
    positions: 3,
    type: "Remote",
    salary: "$65,000",
    salaryNum: 65000,
    category: "Marketing",
    tags: ["Content Marketing", "SEO", "Social Media"],
    posted: "1 week ago",
    requirements: [
      "3+ years in content strategy",
      "Strong writing and editing skills",
      "SEO knowledge",
      "Social media expertise",
    ],
    responsibilities: [
      "Develop content calendar",
      "Write and edit long-form content",
      "Manage social media presence",
      "Measure content performance",
    ],
  },
  {
    id: 13,
    company: "Google",
    logo: "assets/google.jpg",
    location: "USA",
    title: "Machine Learning Engineer",
    description:
      "Build and deploy machine learning models that power Google's core products and services at scale.",
    positions: 6,
    type: "Full Time",
    salary: "$175,000",
    salaryNum: 175000,
    category: "Technology",
    verified: true,
    tags: ["Python", "TensorFlow", "ML Ops"],
    posted: "Today",
    requirements: [
      "4+ years ML experience",
      "Strong Python & TensorFlow",
      "Experience deploying at scale",
      "PhD or Master's preferred",
    ],
    responsibilities: [
      "Design ML pipelines",
      "Train and evaluate models",
      "Collaborate with research teams",
      "Monitor model performance",
    ],
  },
  {
    id: 14,
    company: "Amazon",
    logo: "assets/amazon1.jpg",
    location: "Remote",
    title: "DevOps Engineer",
    description:
      "Build and maintain robust CI/CD pipelines, manage cloud infrastructure, and ensure system reliability.",
    positions: 4,
    type: "Remote",
    salary: "$120,000",
    salaryNum: 120000,
    category: "Technology",
    verified: true,
    tags: ["AWS", "Docker", "Kubernetes"],
    posted: "2 days ago",
    requirements: [
      "3+ years DevOps experience",
      "AWS certifications preferred",
      "Strong scripting skills",
      "CI/CD pipeline experience",
    ],
    responsibilities: [
      "Build CI/CD pipelines",
      "Manage cloud infrastructure",
      "Automate deployment processes",
      "Monitor system health",
    ],
  },
  {
    id: 15,
    company: "Microsoft",
    logo: "assets/microsoft.jpg",
    location: "UK",
    title: "Cybersecurity Analyst",
    description:
      "Protect company assets by monitoring security threats, conducting risk assessments, and implementing security protocols.",
    positions: 3,
    type: "Full Time",
    salary: "$95,000",
    salaryNum: 95000,
    category: "Technology",
    verified: true,
    tags: ["Security", "SIEM", "Threat Analysis"],
    posted: "3 days ago",
    requirements: [
      "3+ years in cybersecurity",
      "CISSP or CEH certification",
      "SIEM tools experience",
      "Incident response skills",
    ],
    responsibilities: [
      "Monitor security incidents",
      "Conduct vulnerability assessments",
      "Implement security policies",
      "Train staff on security",
    ],
  },
  {
    id: 16,
    company: "LinkedIn",
    logo: "assets/linkedin.jpg",
    location: "Remote",
    title: "UI Developer",
    description:
      "Build responsive, accessible, and pixel-perfect user interfaces for LinkedIn's global platform.",
    positions: 5,
    type: "Remote",
    salary: "$90,000",
    salaryNum: 90000,
    category: "Design",
    verified: true,
    tags: ["React", "CSS", "Accessibility"],
    posted: "1 week ago",
    requirements: [
      "3+ years UI development",
      "Strong React & CSS",
      "Accessibility knowledge",
      "Design system experience",
    ],
    responsibilities: [
      "Build UI components",
      "Maintain design system",
      "Optimise for performance",
      "Work with design team",
    ],
  },
  {
    id: 17,
    company: "Figma",
    logo: "assets/figma.jpg",
    location: "USA",
    title: "Brand Manager",
    description:
      "Lead Figma's global brand strategy, manage brand identity, and create compelling brand experiences.",
    positions: 2,
    type: "Full Time",
    salary: "$105,000",
    salaryNum: 105000,
    category: "Marketing",
    verified: true,
    tags: ["Brand Strategy", "Creative Direction", "Marketing"],
    posted: "4 days ago",
    requirements: [
      "5+ years brand management",
      "Strong creative vision",
      "Agency background preferred",
      "Portfolio required",
    ],
    responsibilities: [
      "Define brand guidelines",
      "Oversee brand campaigns",
      "Manage agency relationships",
      "Track brand metrics",
    ],
  },
  {
    id: 18,
    company: "Google",
    logo: "assets/google.jpg",
    location: "Ghana",
    title: "Business Development Manager",
    description:
      "Identify and close new business opportunities, manage strategic partnerships, and grow revenue in West Africa.",
    positions: 3,
    type: "Full Time",
    salary: "$80,000",
    salaryNum: 80000,
    category: "Sales",
    verified: true,
    tags: ["B2B", "Partnerships", "Negotiation"],
    posted: "5 days ago",
    requirements: [
      "5+ years BD experience",
      "Proven deal track record",
      "Strong network in tech",
      "Excellent communication",
    ],
    responsibilities: [
      "Identify new partners",
      "Negotiate strategic deals",
      "Manage partner relationships",
      "Report on pipeline",
    ],
  },
  {
    id: 19,
    company: "X (Twitter)",
    logo: "assets/x.jpg",
    location: "USA",
    title: "Financial Analyst",
    description:
      "Analyse financial performance, build forecasting models, and provide strategic recommendations to leadership.",
    positions: 2,
    type: "Full Time",
    salary: "$85,000",
    salaryNum: 85000,
    category: "Finance",
    verified: false,
    tags: ["Excel", "Financial Modelling", "Forecasting"],
    posted: "1 week ago",
    requirements: [
      "3+ years finance experience",
      "Strong Excel & modelling",
      "CFA candidate preferred",
      "Analytical mindset",
    ],
    responsibilities: [
      "Build financial models",
      "Analyse P&L statements",
      "Prepare investor reports",
      "Support budget planning",
    ],
  },
  {
    id: 20,
    company: "Amazon",
    logo: "assets/amazon1.jpg",
    location: "Germany",
    title: "Warehouse Operations Manager",
    description:
      "Oversee day-to-day warehouse operations, manage teams of 50+, and ensure delivery targets are consistently met.",
    positions: 4,
    type: "Full Time",
    salary: "$75,000",
    salaryNum: 75000,
    category: "Logistics",
    verified: true,
    tags: ["Warehouse Ops", "Team Management", "KPI Tracking"],
    posted: "3 days ago",
    requirements: [
      "4+ years warehouse management",
      "Strong leadership skills",
      "ERP system experience",
      "German language preferred",
    ],
    responsibilities: [
      "Manage warehouse teams",
      "Optimise picking & packing",
      "Track KPIs and SLAs",
      "Ensure health & safety",
    ],
  },
  {
    id: 21,
    company: "Microsoft",
    logo: "assets/microsoft.jpg",
    location: "Remote",
    title: "Technical Writer",
    description:
      "Create clear, accurate, and user-friendly technical documentation for Microsoft's developer tools and APIs.",
    positions: 3,
    type: "Remote",
    salary: "$72,000",
    salaryNum: 72000,
    category: "Admin",
    verified: false,
    tags: ["Technical Writing", "API Docs", "Markdown"],
    posted: "Today",
    requirements: [
      "3+ years technical writing",
      "Familiarity with APIs & SDKs",
      "Strong grammar and clarity",
      "Markdown proficiency",
    ],
    responsibilities: [
      "Write API documentation",
      "Maintain developer guides",
      "Work with engineering teams",
      "Review and edit content",
    ],
  },
  {
    id: 22,
    company: "Figma",
    logo: "assets/figma.jpg",
    location: "USA",
    title: "Motion Designer",
    description:
      "Create stunning animations and motion graphics that bring Figma's product and brand to life.",
    positions: 2,
    type: "Full Time",
    salary: "$95,000",
    salaryNum: 95000,
    category: "Design",
    verified: true,
    tags: ["After Effects", "Motion Graphics", "Animation"],
    posted: "2 days ago",
    requirements: [
      "3+ years motion design",
      "After Effects expert",
      "Strong portfolio",
      "Product animation experience",
    ],
    responsibilities: [
      "Create product animations",
      "Design onboarding flows",
      "Develop brand motion guidelines",
      "Collaborate with marketing",
    ],
  },
  {
    id: 23,
    company: "MTN",
    logo: "assets/mtn.jpg",
    location: "USA",
    title: "Customer Success Manager",
    description:
      "Manage enterprise customer relationships, drive product adoption, and ensure clients achieve their goals.",
    positions: 5,
    type: "Internship",
    salary: "$80,000",
    salaryNum: 80000,
    category: "Sales",
    verified: true,
    tags: ["Customer Success", "SaaS", "Onboarding"],
    posted: "Today",
    requirements: [
      "3+ years customer success",
      "SaaS experience",
      "Strong communication",
      "Data-driven mindset",
    ],
    responsibilities: [
      "Manage enterprise accounts",
      "Drive product adoption",
      "Conduct QBRs with clients",
      "Identify upsell opportunities",
    ],
  },
  {
    id: 24,
    company: "Google",
    logo: "assets/google.jpg",
    location: "Dubai",
    title: "Accounting Manager",
    description:
      "Lead the accounting function for Google's Middle East operations, managing a team of 8 accountants.",
    positions: 1,
    type: "Full Time",
    salary: "$98,000",
    salaryNum: 98000,
    category: "Finance",
    verified: true,
    tags: ["GAAP", "Team Leadership", "Reporting"],
    posted: "6 days ago",
    requirements: [
      "6+ years accounting experience",
      "CPA or ACCA qualified",
      "Team management experience",
      "IFRS knowledge",
    ],
    responsibilities: [
      "Oversee financial reporting",
      "Manage month-end close",
      "Lead a team of accountants",
      "Liaise with external auditors",
    ],
  },
];

function filterJobs() {
  const search = (
    document.getElementById("job-search-input")?.value || ""
  ).toLowerCase();
  const category = document.getElementById("job-category-filter")?.value || "";
  const type = document.getElementById("job-type-filter")?.value || "";
  const sort = document.getElementById("jobs-sort")?.value || "newest";
  const remoteOnly =
    document.getElementById("remote-only-toggle")?.checked || false;

  let filtered = jobsData.filter((job) => {
    const matchSearch =
      !search ||
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.description.toLowerCase().includes(search) ||
      (job.tags && job.tags.some((t) => t.toLowerCase().includes(search)));
    const matchCategory = !category || job.category === category;
    const matchType = !type || job.type === type;
    const matchRemote =
      !remoteOnly || job.type === "Remote" || job.location === "Remote";
    return matchSearch && matchCategory && matchType && matchRemote;
  });

  // Sort
  if (sort === "salary-high") {
    filtered.sort((a, b) => b.salaryNum - a.salaryNum);
  } else if (sort === "salary-low") {
    filtered.sort((a, b) => a.salaryNum - b.salaryNum);
  } else if (sort === "match" && currentUser) {
    filtered.sort((a, b) => (getMatchScore(b) || 0) - (getMatchScore(a) || 0));
  } else {
    filtered.sort((a, b) => a.id - b.id);
  }

  const countEl = document.getElementById("jobs-count");
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} job${filtered.length !== 1 ? "s" : ""}`;
  }

  renderJobs(filtered, "jobs-grid");
}

function renderJobs(jobs, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  if (jobs.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="ri-search-line"></i>
        <h3>No jobs found</h3>
        <p>Try adjusting your filters or search terms.</p>
      </div>`;
    return;
  }

  grid.innerHTML = jobs
    .map((job) => {
      const score = getMatchScore(job);
      const isSaved = savedJobs.includes(job.id);
      return `
    <div class="job_card" onclick="openJobDetail(${job.id})">
      <div class="job_card_header">
        <img src="${job.logo}" alt="${job.company}" onerror="this.src='assets/figma.jpg'"
          onclick="event.stopPropagation(); openCompanyProfile('${job.company}')"
          style="cursor:pointer" title="View ${job.company}" />
        <div>
          <h5>${job.company}${job.verified ? ' <span class="verified-badge" title="Verified"><i class="ri-verified-badge-fill"></i></span>' : ""}</h5>
          <h6><i class="ri-map-pin-line"></i> ${job.location}</h6>
        </div>
        <span class="job-posted-badge">${job.posted}</span>
      </div>
      <h4>${job.title}</h4>
      <p>${job.description}</p>
      <div class="job_card_tags">
        ${(job.tags || []).map((t) => `<span class="job-tag">${t}</span>`).join("")}
      </div>
      ${
        score !== null
          ? `
        <div class="match-score-bar">
          <span style="color:${getScoreColor(score)};font-weight:700;font-size:0.8rem"><i class="ri-bar-chart-fill"></i> ${score}% Match</span>
          <div class="match-bar-bg"><div class="match-bar-fill" style="width:${score}%;background:${getScoreColor(score)}"></div></div>
        </div>`
          : ""
      }
      <div class="job_card_footer">
        <span>${job.positions} positions</span>
        <span>${job.type}</span>
        <span>${job.salary}/Year</span>
      </div>
      <div class="job-card-actions">
        <button class="job-card-apply-btn" onclick="event.stopPropagation(); handleApply(${job.id})">
          <i class="ri-send-plane-line"></i> Apply Now
        </button>
        <button class="save-job-btn ${isSaved ? "saved" : ""}" data-save-id="${job.id}"
          onclick="event.stopPropagation(); toggleSaveJob(${job.id})"
          title="${isSaved ? "Unsave" : "Save job"}">
          ${isSaved ? '<i class="ri-bookmark-fill"></i>' : '<i class="ri-bookmark-line"></i>'}
        </button>
      </div>
    </div>`;
    })
    .join("");
}

function renderJobsGrid() {
  filterJobs();
}

function openBrowseWithFilter(category) {
  openPage("browse-jobs-page");
  setTimeout(() => {
    const catFilter = document.getElementById("job-category-filter");
    if (catFilter) {
      catFilter.value = category;
      filterJobs();
    }
  }, 100);
}

function openJobDetail(jobId) {
  const job = jobsData.find((j) => j.id === jobId);
  if (!job) return;
  const score = getMatchScore(job);

  const content = document.getElementById("job-detail-content");
  content.innerHTML = `
    <div class="job-detail-header">
      <img src="${job.logo}" alt="${job.company}" onerror="this.src='assets/figma.jpg'"
        onclick="closeModal('job-detail-modal'); openCompanyProfile('${job.company}')"
        style="cursor:pointer" title="View ${job.company}" />
      <div>
        <h2>${job.title}</h2>
        <p>${job.company}${job.verified ? ' <span class="verified-badge"><i class="ri-verified-badge-fill"></i> Verified</span>' : ""} &bull; Posted ${job.posted}</p>
      </div>
    </div>
    <div class="job-detail-tags">
      <span class="job-detail-tag jdt-location"><i class="ri-map-pin-line"></i> ${job.location}</span>
      <span class="job-detail-tag jdt-type"><i class="ri-time-line"></i> ${job.type}</span>
      <span class="job-detail-tag jdt-salary"><i class="ri-money-dollar-circle-line"></i> ${job.salary}/Year</span>
      <span class="job-detail-tag jdt-positions"><i class="ri-user-line"></i> ${job.positions} Positions</span>
      ${score !== null ? `<span class="job-detail-tag" style="background:${getScoreColor(score)}20;color:${getScoreColor(score)}"><i class="ri-bar-chart-fill"></i> ${score}% Match</span>` : ""}
    </div>
    <div class="job-detail-section">
      <h4><i class="ri-file-text-line"></i> About the Role</h4>
      <p>${job.description}</p>
    </div>
    <div class="job-detail-section">
      <h4><i class="ri-checkbox-circle-line"></i> Requirements</h4>
      <ul>${(job.requirements || []).map((r) => `<li>${r}</li>`).join("")}</ul>
    </div>
    <div class="job-detail-section">
      <h4><i class="ri-task-line"></i> Responsibilities</h4>
      <ul>${(job.responsibilities || []).map((r) => `<li>${r}</li>`).join("")}</ul>
    </div>
    <div class="job-detail-section">
      <h4><i class="ri-price-tag-3-line"></i> Skills</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${(job.tags || []).map((t) => `<span class="skill-chip have"><i class="ri-check-line"></i>${t}</span>`).join("")}
      </div>
    </div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:.5rem">
      <button class="btn apply-big-btn" onclick="handleApply(${job.id})">
        <i class="ri-send-plane-line"></i> Apply for this Position
      </button>
      <button class="btn btn-outline" style="flex:1;justify-content:center" onclick="toggleSaveJob(${job.id})">
        <i class="ri-bookmark-line"></i> Save Job
      </button>
    </div>
  `;

  openModal("job-detail-modal");
}

function handleApply(jobId) {
  if (!currentUser) {
    closeModal("job-detail-modal");
    showToast("⚠️ Please register or log in to apply for jobs.");
    setTimeout(() => openModal("register-modal"), 600);
    return;
  }
  const job = jobsData.find((j) => j.id === jobId);
  if (!job) return;

  const already = applications.find((a) => a.jobId === jobId);
  if (already) {
    showToast(`ℹ️ You already applied for ${job.title}.`);
    return;
  }

  applications.push({
    jobId,
    company: job.company,
    title: job.title,
    logo: job.logo,
    status: "Applied",
    appliedAt: new Date().toISOString(),
  });
  saveData();
  updateNavBadges();

  closeModal("job-detail-modal");
  showToast(
    `✅ Application sent for <strong>${job.title}</strong> at ${job.company}!`,
  );
  setTimeout(() => {
    addNotification(
      `📬 You applied for <strong>${job.title}</strong> at ${job.company}. Good luck!`,
    );
  }, 800);
}

function openCareerPath() {
  openPage("career-path-page");

  const notReg = document.getElementById("career-not-registered");
  const careerContent = document.getElementById("career-content");

  if (!currentUser) {
    if (notReg) notReg.classList.remove("hidden");
    if (careerContent) careerContent.classList.add("hidden");
    return;
  }

  if (notReg) notReg.classList.add("hidden");
  if (careerContent) careerContent.classList.remove("hidden");

  renderCareerPath();
}

function getMatchedJobs(user) {
  if (!user) return [];
  return jobsData
    .filter((job) => {
      const catMatch =
        job.category === user.category || job.category === "Technology";
      const typeMatch =
        !user.jobType ||
        user.jobType === "any" ||
        job.type.toLowerCase().includes(user.jobType.replace("-", " "));
      return catMatch || typeMatch;
    })
    .slice(0, 4);
}

function renderCareerPath() {
  if (!currentUser) return;

  const greeting = document.getElementById("career-greeting");
  if (greeting) {
    greeting.textContent = `Here's your personalised roadmap, ${currentUser.firstName} 👋`;
  }

  const profileCard = document.getElementById("career-profile-card");
  if (profileCard) {
    const initials =
      `${currentUser.firstName[0] || ""}${currentUser.lastName[0] || ""}`.toUpperCase();
    const educationLabels = {
      shs: "Senior High School",
      diploma: "Diploma / HND",
      bachelors: "Bachelor's Degree",
      masters: "Master's Degree",
      phd: "PhD",
      vocational: "Vocational / Technical",
    };
    const completeness = Math.min(
      100,
      [
        currentUser.firstName,
        currentUser.lastName,
        currentUser.email,
        currentUser.phone,
        currentUser.location,
        currentUser.course,
        currentUser.skills?.length,
        currentUser.bio,
      ].filter(Boolean).length * 13,
    );
    profileCard.innerHTML = `
      <div class="career-profile-avatar">${initials}</div>
      <div class="career-profile-info">
        <h3>${currentUser.firstName} ${currentUser.lastName}</h3>
        <p>${educationLabels[currentUser.education] || currentUser.education} &bull; ${currentUser.course || "N/A"} &bull; ${currentUser.location || "N/A"}</p>
        <div class="profile-tags">
          <span class="profile-tag">${currentUser.category || "General"}</span>
          <span class="profile-tag">${currentUser.jobType || "Any"}</span>
          ${parseInt(currentUser.experience) === 0 ? '<span class="profile-tag">Fresh Graduate</span>' : `<span class="profile-tag">${currentUser.experience}+ yrs exp</span>`}
        </div>
        <div class="profile-completeness">
          <span style="font-size:.78rem;opacity:.85">Profile ${completeness}% complete</span>
          <div class="completeness-bar"><div class="completeness-fill" style="width:${completeness}%"></div></div>
        </div>
      </div>
      <button class="btn btn-outline profile-edit-btn" onclick="openProfileModal()" style="border-color:rgba(255,255,255,0.4);color:white;margin-left:auto;flex-shrink:0"><i class="ri-edit-line"></i> Edit Profile</button>
    `;
  }

  const roadmapEl = document.getElementById("career-roadmap");
  if (roadmapEl) {
    const steps = getRoadmapSteps(currentUser);
    roadmapEl.innerHTML = `<div class="roadmap-steps">${steps
      .map(
        (step, i) => `
      <div class="roadmap-step ${step.current ? "current" : i < 1 ? "done" : ""}">
        <div class="roadmap-step-icon">${step.icon}</div>
        <div class="roadmap-step-content">
          <div class="roadmap-step-level">${step.level}</div>
          <h4>${step.title}</h4>
          <p>${step.desc}</p>
          <span class="roadmap-step-time"><i class="ri-time-line"></i> ${step.time}</span>
        </div>
        ${i < steps.length - 1 ? '<div class="roadmap-connector"></div>' : ""}
      </div>`,
      )
      .join("")}</div>`;
  }

  const pathsGrid = document.getElementById("career-paths-grid");
  if (pathsGrid) {
    const paths = getCareerPaths(currentUser);
    pathsGrid.innerHTML = paths
      .map(
        (path) => `
      <div class="career-path-card">
        <div class="career-path-icon">${path.icon}</div>
        <h4>${path.title}</h4>
        <p>${path.description}</p>
        <span class="career-path-match">${path.match}% Match</span>
      </div>
    `,
      )
      .join("");
  }

  const skillsDiv = document.getElementById("skills-to-build");
  if (skillsDiv) {
    const userSkills = (currentUser.skills || []).map((s) => s.toLowerCase());
    const recommended = getRecommendedSkills(currentUser);
    skillsDiv.innerHTML = recommended
      .map((skill) => {
        const has = userSkills.some((s) =>
          s.includes(skill.name.toLowerCase()),
        );
        return `
        <span class="skill-chip ${has ? "have" : "need"}">
          <i class="ri-${has ? "check" : "add"}-line"></i> ${skill.name}
        </span>
      `;
      })
      .join("");
  }

  const resourcesEl = document.getElementById("learning-resources");
  if (resourcesEl) {
    const resources = getLearningResources(currentUser.category);
    resourcesEl.innerHTML = resources
      .map(
        (r) => `
      <a href="${r.url}" target="_blank" class="resource-card">
        <div class="resource-icon">${r.icon}</div>
        <div>
          <strong>${r.title}</strong>
          <p>${r.platform} &bull; ${r.type}</p>
        </div>
        <i class="ri-external-link-line" style="color:var(--primary-color);flex-shrink:0"></i>
      </a>`,
      )
      .join("");
  }

  const matchedGrid = document.getElementById("matched-jobs-grid");
  if (matchedGrid) {
    const matched = getMatchedJobs(currentUser);
    renderJobs(matched, "matched-jobs-grid");
  }
}

function getCareerPaths(user) {
  const allPaths = {
    Technology: [
      {
        icon: "💻",
        title: "Software Engineer",
        description:
          "Build and maintain scalable software systems across web, mobile, and cloud platforms.",
        match: 95,
      },
      {
        icon: "☁️",
        title: "Cloud Architect",
        description:
          "Design and manage cloud infrastructure solutions for businesses of all sizes.",
        match: 87,
      },
      {
        icon: "📊",
        title: "Data Scientist",
        description:
          "Extract insights from data to drive business strategy and product decisions.",
        match: 78,
      },
    ],
    Design: [
      {
        icon: "🎨",
        title: "Senior UX Designer",
        description:
          "Lead the design of complex digital products with a strong user-centred approach.",
        match: 92,
      },
      {
        icon: "🖌️",
        title: "Brand Designer",
        description:
          "Craft visual identities and brand systems for businesses across industries.",
        match: 85,
      },
      {
        icon: "📱",
        title: "Product Designer",
        description:
          "Shape end-to-end product experiences from research to high-fidelity design.",
        match: 80,
      },
    ],
    Marketing: [
      {
        icon: "📢",
        title: "Growth Marketer",
        description:
          "Drive user acquisition and revenue through data-driven marketing campaigns.",
        match: 90,
      },
      {
        icon: "✍️",
        title: "Content Strategist",
        description:
          "Build and execute content plans that grow brand awareness and authority.",
        match: 83,
      },
      {
        icon: "📈",
        title: "Digital Marketing Manager",
        description:
          "Lead digital campaigns across SEO, PPC, social and email channels.",
        match: 88,
      },
    ],
    Finance: [
      {
        icon: "💰",
        title: "Financial Analyst",
        description:
          "Analyse financial data and provide forecasting and investment recommendations.",
        match: 91,
      },
      {
        icon: "📋",
        title: "Audit Manager",
        description:
          "Oversee internal and external audit processes to ensure regulatory compliance.",
        match: 80,
      },
      {
        icon: "🏦",
        title: "Investment Banker",
        description:
          "Advise clients on capital raising, M&A and financial structuring.",
        match: 75,
      },
    ],
    Sales: [
      {
        icon: "🤝",
        title: "Business Development Manager",
        description:
          "Identify new business opportunities and manage high-value client relationships.",
        match: 93,
      },
      {
        icon: "🎯",
        title: "Sales Director",
        description:
          "Lead regional or national sales teams to consistently exceed revenue targets.",
        match: 85,
      },
      {
        icon: "🌍",
        title: "Account Executive",
        description:
          "Manage and grow key enterprise accounts with long-term relationship building.",
        match: 80,
      },
    ],
    Admin: [
      {
        icon: "🗂️",
        title: "Operations Manager",
        description:
          "Streamline business operations to increase efficiency and reduce costs.",
        match: 88,
      },
      {
        icon: "👔",
        title: "HR Director",
        description:
          "Shape company culture, talent strategy, and employee experience at scale.",
        match: 82,
      },
      {
        icon: "📌",
        title: "Project Manager",
        description:
          "Deliver complex projects on time and within budget using agile methodology.",
        match: 85,
      },
    ],
    Logistics: [
      {
        icon: "🚛",
        title: "Supply Chain Director",
        description:
          "Optimise end-to-end supply chain operations across global markets.",
        match: 90,
      },
      {
        icon: "📦",
        title: "Procurement Manager",
        description:
          "Lead strategic sourcing and vendor management to reduce costs and risk.",
        match: 84,
      },
      {
        icon: "🔄",
        title: "Logistics Coordinator",
        description:
          "Manage daily movement of goods and ensure on-time delivery to customers.",
        match: 87,
      },
    ],
  };

  return (allPaths[user.category] || allPaths["Technology"]).slice(0, 3);
}

function getRecommendedSkills(user) {
  const skillMap = {
    Technology: [
      "Python",
      "React",
      "Node.js",
      "SQL",
      "AWS",
      "TypeScript",
      "Docker",
    ],
    Design: [
      "Figma",
      "Sketch",
      "User Research",
      "Prototyping",
      "Adobe XD",
      "Design Systems",
    ],
    Marketing: [
      "Google Analytics",
      "SEO",
      "Copywriting",
      "HubSpot",
      "A/B Testing",
      "Content Strategy",
    ],
    Finance: [
      "Excel",
      "Financial Modelling",
      "SAP",
      "Power BI",
      "GAAP",
      "Bloomberg",
    ],
    Sales: [
      "CRM",
      "Salesforce",
      "Negotiation",
      "Cold Outreach",
      "LinkedIn Sales Navigator",
    ],
    Admin: [
      "JIRA",
      "MS Office",
      "Project Planning",
      "People Management",
      "Slack",
      "Process Improvement",
    ],
    Logistics: [
      "SAP",
      "ERP",
      "Supply Chain Management",
      "Procurement",
      "Inventory Management",
    ],
  };
  const skills = skillMap[user.category] || skillMap["Technology"];
  return skills.map((s) => ({ name: s }));
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof Swiper !== "undefined") {
    new Swiper(".swiper", {
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      pagination: { el: ".swiper-pagination", clickable: true },
      effect: "fade",
      fadeEffect: { crossFade: true },
    });
  }

  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      origin: "bottom",
      distance: "30px",
      duration: 700,
      delay: 100,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      reset: false,
    });

    sr.reveal(".steps_card", { interval: 100 });
    sr.reveal(".explore_card", { interval: 80 });
    sr.reveal(".job_card", { interval: 80 });
    sr.reveal(".offer_card", { interval: 100 });
    sr.reveal(".salary_bar_card", { interval: 80 });
    sr.reveal(".faq_item", { interval: 80 });
    sr.reveal(".section_header", {});
    sr.reveal(".section_description", { delay: 150 });
    sr.reveal(".newsletter_card", {});
  }

  renderNotifications();

  if (!document.getElementById("toast-style")) {
    const style = document.createElement("style");
    style.id = "toast-style";
    style.textContent = `
      .toast {
        position: fixed;
        bottom: 2.5rem;
        left: 50%;
        transform: translateY(20px) translateX(-50%);
        background: #1a1a2e;
        color: white;
        padding: 0.85rem 1.5rem;
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 500;
        font-family: 'DM Sans', sans-serif;
        z-index: 9999;
        box-shadow: 0 8px 32px rgba(0,0,0,0.25);
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        pointer-events: none;
        max-width: 380px;
        text-align: center;
        line-height: 1.4;
      }
      :root.dark .toast {
        background: #f0f0f5;
        color: #1a1a2e;
      }
      .job-posted-badge {
        margin-left: auto;
        font-size: 0.72rem;
        font-weight: 600;
        color: var(--text-light);
        background: var(--extra-light);
        padding: 3px 8px;
        border-radius: 20px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .job_card_tags {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-bottom: 0.75rem;
      }
      .job-tag {
        font-size: 0.72rem;
        font-weight: 600;
        background: var(--primary-light);
        color: var(--primary-color);
        padding: 2px 8px;
        border-radius: 20px;
      }
      .job_card:hover .job-tag {
        background: rgba(255,255,255,0.2);
        color: white;
      }
      .job_card:hover .job-posted-badge {
        background: rgba(255,255,255,0.15);
        color: rgba(255,255,255,0.8);
      }
      :root.dark .steps_card {
        background: var(--bg-card);
        border-color: var(--border-color);
      }
      :root.dark .steps_card h4,
      :root.dark .steps_card p {
        color: var(--text-dark);
      }
      :root.dark .career-path-card {
        background: var(--bg-card);
        border-color: var(--border-color);
      }
      :root.dark .job-tag {
        background: rgba(139, 92, 246, 0.15);
        color: var(--primary-color);
      }
    `;
    document.head.appendChild(style);
  }
});

function getMatchScore(job) {
  if (!currentUser) return null;
  let score = 0;
  if (job.category === currentUser.category) score += 40;
  const userSkills = (currentUser.skills || []).map((s) => s.toLowerCase());
  const jobTags = (job.tags || []).map((t) => t.toLowerCase());
  const matches = jobTags.filter((t) =>
    userSkills.some((s) => s.includes(t) || t.includes(s)),
  );
  score += Math.min(matches.length * 15, 45);
  const typeMap = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    internship: "Internship",
    remote: "Remote",
  };
  if (
    currentUser.jobType === "any" ||
    job.type === typeMap[currentUser.jobType]
  )
    score += 15;
  return Math.min(score, 100);
}
function getScoreColor(score) {
  if (score >= 80) return "#34a753";
  if (score >= 50) return "#fbbc09";
  return "#f04a0c";
}

function toggleSaveJob(jobId) {
  if (!currentUser) {
    showToast("⚠️ Please register to save jobs.");
    setTimeout(() => openModal("register-modal"), 400);
    return;
  }
  const idx = savedJobs.indexOf(jobId);
  const job = jobsData.find((j) => j.id === jobId);
  if (idx === -1) {
    savedJobs.push(jobId);
    showToast(
      `🔖 <strong>${job ? job.title : "Job"}</strong> saved! View in Saved Jobs.`,
    );
  } else {
    savedJobs.splice(idx, 1);
    showToast("Removed from saved jobs.");
  }
  saveData();
  updateNavBadges();
  document.querySelectorAll(`[data-save-id="${jobId}"]`).forEach((btn) => {
    const isSaved = savedJobs.includes(jobId);
    btn.innerHTML = isSaved
      ? '<i class="ri-bookmark-fill"></i>'
      : '<i class="ri-bookmark-line"></i>';
    btn.classList.toggle("saved", isSaved);
    btn.title = isSaved ? "Remove from saved" : "Save job";
  });
}

function updateNavBadges() {
  const savedBadge = document.getElementById("saved-count-badge");
  const appBadge = document.getElementById("app-count-badge");
  if (savedBadge) {
    savedBadge.textContent = savedJobs.length;
    savedBadge.classList.toggle("hidden", savedJobs.length === 0);
  }
  if (appBadge) {
    appBadge.textContent = applications.length;
    appBadge.classList.toggle("hidden", applications.length === 0);
  }
}

function renderSavedJobs() {
  const grid = document.getElementById("saved-jobs-grid");
  if (!grid) return;
  if (!currentUser) {
    grid.innerHTML = `<div class="no-results"><i class="ri-bookmark-line"></i><h3>Not logged in</h3><p>Register to save and view bookmarked jobs.</p></div>`;
    return;
  }
  const jobs = jobsData.filter((j) => savedJobs.includes(j.id));
  if (!jobs.length) {
    grid.innerHTML = `<div class="no-results"><i class="ri-bookmark-line"></i><h3>No saved jobs yet</h3><p>Browse jobs and click the bookmark icon to save them here.</p></div>`;
    return;
  }
  renderJobs(jobs, "saved-jobs-grid");
}

function renderTracker() {
  const summaryEl = document.getElementById("tracker-summary");
  const boardEl = document.getElementById("tracker-board");
  if (!currentUser) {
    if (boardEl)
      boardEl.innerHTML = `<div class="no-results"><i class="ri-list-check"></i><h3>Not logged in</h3><p>Register to track your applications.</p></div>`;
    return;
  }
  const statuses = ["Applied", "Interview", "Offer", "Rejected"];
  const counts = {};
  statuses.forEach(
    (s) => (counts[s] = applications.filter((a) => a.status === s).length),
  );

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="tracker-stats">
        <div class="tracker-stat"><span class="tstat-num">${applications.length}</span><span class="tstat-label">Total</span></div>
        <div class="tracker-stat applied"><span class="tstat-num">${counts.Applied}</span><span class="tstat-label">Applied</span></div>
        <div class="tracker-stat interview"><span class="tstat-num">${counts.Interview}</span><span class="tstat-label">Interview</span></div>
        <div class="tracker-stat offer"><span class="tstat-num">${counts.Offer}</span><span class="tstat-label">Offer</span></div>
        <div class="tracker-stat rejected"><span class="tstat-num">${counts.Rejected}</span><span class="tstat-label">Rejected</span></div>
      </div>`;
  }
  if (boardEl) {
    if (!applications.length) {
      boardEl.innerHTML = `<div class="no-results"><i class="ri-send-plane-line"></i><h3>No applications yet</h3><p>Apply to jobs and track them all here.</p></div>`;
      return;
    }
    boardEl.innerHTML = `<div class="tracker-columns">${statuses
      .map(
        (status) => `
      <div class="tracker-col">
        <div class="tracker-col-header ${status.toLowerCase()}">${status} <span class="tracker-col-count">${counts[status]}</span></div>
        <div class="tracker-col-cards">
          ${
            applications
              .filter((a) => a.status === status)
              .map(
                (app) => `
            <div class="tracker-card">
              <div class="tracker-card-header">
                <img src="${app.logo}" alt="${app.company}" onerror="this.src='assets/figma.jpg'" />
                <div><strong>${app.title}</strong><p>${app.company}</p></div>
              </div>
              <p class="tracker-date">${new Date(app.appliedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
              <div class="tracker-actions">
                ${statuses
                  .filter((s) => s !== status)
                  .map(
                    (s) =>
                      `<button class="tracker-move-btn" onclick="moveApplication('${app.jobId}','${s}')">${s}</button>`,
                  )
                  .join("")}
                <button class="tracker-remove-btn" onclick="removeApplication('${app.jobId}')"><i class="ri-delete-bin-line"></i></button>
              </div>
            </div>`,
              )
              .join("") ||
            `<div class="tracker-empty-col">No applications</div>`
          }
        </div>
      </div>`,
      )
      .join("")}</div>`;
  }
}

function moveApplication(jobId, newStatus) {
  const app = applications.find((a) => a.jobId == jobId);
  if (app) {
    app.status = newStatus;
    saveData();
    renderTracker();
    showToast(`✅ Moved to <strong>${newStatus}</strong>`);
  }
}

function removeApplication(jobId) {
  applications = applications.filter((a) => a.jobId != jobId);
  saveData();
  updateNavBadges();
  renderTracker();
  showToast("🗑️ Application removed.");
}

const companyData = {
  Figma: {
    logo: "assets/figma.jpg",
    hq: "San Francisco, USA",
    size: "1,000–5,000",
    industry: "Design / Software",
    about:
      "Figma is a collaborative design platform used by millions worldwide. Known for real-time collaboration and powerful design tools.",
    founded: "2012",
    website: "figma.com",
  },
  LinkedIn: {
    logo: "assets/linkedin.jpg",
    hq: "Sunnyvale, USA",
    size: "10,000+",
    industry: "Professional Networking",
    about:
      "LinkedIn is the world's largest professional network, connecting professionals and companies across every industry globally.",
    founded: "2003",
    website: "linkedin.com",
  },
  Amazon: {
    logo: "assets/amazon1.jpg",
    hq: "Seattle, USA",
    size: "10,000+",
    industry: "E-Commerce / Cloud",
    about:
      "Amazon is a global leader in e-commerce and cloud computing, operating across 200+ countries.",
    founded: "1994",
    website: "amazon.com",
  },
  Microsoft: {
    logo: "assets/microsoft.jpg",
    hq: "Redmond, USA",
    size: "10,000+",
    industry: "Technology / Cloud",
    about:
      "Microsoft builds software, services, devices, and solutions worldwide. Azure and Office 365 are among its flagship products.",
    founded: "1975",
    website: "microsoft.com",
  },
  Google: {
    logo: "assets/google.jpg",
    hq: "Mountain View, USA",
    size: "10,000+",
    industry: "Technology / Advertising",
    about:
      "Google is a global technology leader in search, cloud, AI, and advertising. Its mission is to organise the world's information.",
    founded: "1998",
    website: "google.com",
  },
  "X (Twitter)": {
    logo: "assets/x.jpg",
    hq: "San Francisco, USA",
    size: "1,000–5,000",
    industry: "Social Media",
    about:
      "X (formerly Twitter) is a global social media platform focused on real-time conversations, news, and public discourse.",
    founded: "2006",
    website: "x.com",
  },
};

function openCompanyProfile(companyName) {
  const co = companyData[companyName];
  const coJobs = jobsData.filter((j) => j.company === companyName);
  const content = document.getElementById("company-modal-content");
  if (!co) {
    content.innerHTML = `<h2>${companyName}</h2><p>No company profile available.</p>`;
    openModal("company-modal");
    return;
  }
  content.innerHTML = `
    <div class="company-profile-header">
      <img src="${co.logo}" alt="${companyName}" class="company-profile-logo" onerror="this.src='assets/figma.jpg'" />
      <div>
        <h2 class="modal-title">${companyName}</h2>
        <p style="color:var(--text-light)">${co.industry} &bull; Founded ${co.founded} &bull; <a href="https://${co.website}" target="_blank" style="color:var(--primary-color)">${co.website}</a></p>
      </div>
    </div>
    <div class="company-info-grid">
      <div class="company-info-item"><i class="ri-map-pin-line"></i><div><strong>Headquarters</strong><p>${co.hq}</p></div></div>
      <div class="company-info-item"><i class="ri-team-line"></i><div><strong>Company Size</strong><p>${co.size} employees</p></div></div>
      <div class="company-info-item"><i class="ri-briefcase-line"></i><div><strong>Open Roles</strong><p>${coJobs.length} positions</p></div></div>
      <div class="company-info-item"><i class="ri-building-line"></i><div><strong>Industry</strong><p>${co.industry}</p></div></div>
    </div>
    <div style="margin-bottom:1.5rem"><h4 style="margin-bottom:.5rem;font-size:1rem">About ${companyName}</h4><p style="color:var(--text-light);line-height:1.7;font-size:.93rem">${co.about}</p></div>
    <h4 style="margin-bottom:1rem;font-size:1rem"><i class="ri-briefcase-line" style="color:var(--primary-color)"></i> Open Positions</h4>
    <div class="jobs-grid">
      ${coJobs
        .map(
          (job) => `
        <div class="job_card" onclick="closeModal('company-modal'); setTimeout(()=>openJobDetail(${job.id}),200)" style="cursor:pointer">
          <div class="job_card_header"><img src="${job.logo}" alt="${job.company}" /><div><h5>${job.company}</h5><h6><i class="ri-map-pin-line"></i> ${job.location}</h6></div><span class="job-posted-badge">${job.posted}</span></div>
          <h4>${job.title}</h4>
          <div class="job_card_tags">${(job.tags || []).map((t) => `<span class="job-tag">${t}</span>`).join("")}</div>
          <div class="job_card_footer"><span>${job.positions} positions</span><span>${job.type}</span><span>${job.salary}/Year</span></div>
        </div>`,
        )
        .join("")}
    </div>`;
  openModal("company-modal");
}

const salaryRanges = {
  Technology: {
    base: [45000, 160000],
    multipliers: { gh: 0.25, us: 1, uk: 0.85, ae: 0.9, de: 0.8, remote: 0.95 },
  },
  Design: {
    base: [35000, 130000],
    multipliers: { gh: 0.2, us: 1, uk: 0.8, ae: 0.85, de: 0.75, remote: 0.9 },
  },
  Marketing: {
    base: [30000, 100000],
    multipliers: { gh: 0.2, us: 1, uk: 0.78, ae: 0.82, de: 0.72, remote: 0.85 },
  },
  Finance: {
    base: [40000, 140000],
    multipliers: { gh: 0.22, us: 1, uk: 0.88, ae: 0.92, de: 0.82, remote: 0.8 },
  },
  Sales: {
    base: [28000, 120000],
    multipliers: { gh: 0.18, us: 1, uk: 0.75, ae: 0.88, de: 0.7, remote: 0.82 },
  },
  Admin: {
    base: [25000, 95000],
    multipliers: { gh: 0.2, us: 1, uk: 0.76, ae: 0.8, de: 0.72, remote: 0.78 },
  },
  Logistics: {
    base: [22000, 90000],
    multipliers: { gh: 0.18, us: 1, uk: 0.72, ae: 0.78, de: 0.7, remote: 0.75 },
  },
};
const expMultipliers = { 0: 0.7, 1: 0.82, 2: 0.92, 4: 1.05, 6: 1.25 };
const expLabels = {
  0: "No experience",
  1: "< 1 year",
  2: "1–2 years",
  4: "3–5 years",
  6: "6+ years",
};
const locationLabels = {
  gh: "Ghana",
  us: "USA",
  uk: "UK",
  ae: "UAE / Dubai",
  de: "Germany",
  remote: "Remote (Global)",
};

function calculateSalary() {
  const cat = document.getElementById("sal-category").value;
  const exp = document.getElementById("sal-experience").value;
  const loc = document.getElementById("sal-location").value;
  const range = salaryRanges[cat];
  if (!range) return;
  const locM = range.multipliers[loc] || 1;
  const expM = expMultipliers[exp] || 1;
  const low = Math.round((range.base[0] * locM * expM) / 1000) * 1000;
  const high = Math.round((range.base[1] * locM * expM) / 1000) * 1000;
  const mid = Math.round((low + high) / 2 / 1000) * 1000;
  const pct = Math.round(((expM - 0.65) / 0.65) * 100);

  const compareLocs = ["gh", "us", "uk", "ae", "remote"].filter(
    (l) => l !== loc,
  );
  const compareRows = compareLocs
    .map((l) => {
      const lm = range.multipliers[l] || 1;
      const cMid = Math.round((range.base[0] * lm * expM) / 1000) * 1000;
      const cHigh = Math.round((range.base[1] * lm * expM) / 1000) * 1000;
      return `<tr><td>${locationLabels[l]}</td><td style="color:var(--primary-color);font-weight:600">$${cMid.toLocaleString()} – $${cHigh.toLocaleString()}</td></tr>`;
    })
    .join("");

  const resultEl = document.getElementById("salary-result");
  resultEl.style.display = "block";
  resultEl.innerHTML = `
    <div class="salary-result-card">
      <p class="salary-result-label">
        <strong>${cat}</strong> in <strong>${locationLabels[loc]}</strong> &bull; ${expLabels[exp]}
      </p>
      <div class="salary-result-main">$${low.toLocaleString()} – $${high.toLocaleString()} <span>/Year</span></div>
      <div class="salary-result-mid"><i class="ri-focus-3-line"></i> Median: <strong>$${mid.toLocaleString()}/year</strong></div>
      <div class="salary-result-bar-wrap">
        <span class="salary-bar-label">Entry</span>
        <div class="salary-result-bar"><div class="salary-result-fill" style="width:${Math.min(pct, 100)}%"></div></div>
        <span class="salary-bar-label">Senior</span>
      </div>
      <details class="salary-compare-toggle">
        <summary>Compare with other locations</summary>
        <table class="salary-compare-table">
          <thead><tr><th>Location</th><th>Estimated Range</th></tr></thead>
          <tbody>${compareRows}</tbody>
        </table>
      </details>
      <button class="btn btn-outline" style="width:100%;justify-content:center;margin-top:1rem" onclick="closeModal('salary-modal'); openPage('browse-jobs-page')">
        <i class="ri-briefcase-line"></i> Browse ${cat} Jobs
      </button>
    </div>`;
}

const quizQuestions = [
  {
    q: "Which activity do you enjoy most?",
    options: [
      "Writing code or building tech",
      "Designing visuals and experiences",
      "Analysing numbers and data",
      "Selling ideas and persuading people",
      "Organising teams and processes",
      "Moving and managing goods",
    ],
  },
  {
    q: "What is your strongest skill?",
    options: [
      "Problem solving with logic",
      "Creative thinking",
      "Financial analysis",
      "Communication & persuasion",
      "Leadership & coordination",
      "Operations & planning",
    ],
  },
  {
    q: "What work environment suits you?",
    options: [
      "Fast-paced startup",
      "Creative studio",
      "Corporate finance firm",
      "Sales-driven environment",
      "Structured office",
      "Warehouse / logistics",
    ],
  },
  {
    q: "How do you prefer to work?",
    options: [
      "Independently on complex problems",
      "Collaboratively on visual projects",
      "With data and spreadsheets",
      "Meeting new people constantly",
      "Managing teams and projects",
      "Hands-on and on the move",
    ],
  },
  {
    q: "What matters most in a job?",
    options: [
      "Innovation & problem solving",
      "Creativity & expression",
      "Stability & high earning",
      "Commission & growth",
      "Leadership opportunities",
      "Practical tangible output",
    ],
  },
];
const quizCategories = [
  "Technology",
  "Design",
  "Finance",
  "Sales",
  "Admin",
  "Logistics",
];
let quizAnswers = [],
  quizStep = 0;

function startQuiz() {
  quizStep = 0;
  quizAnswers = [];
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const content = document.getElementById("quiz-content");
  if (!content) return;
  if (quizStep >= quizQuestions.length) {
    showQuizResult();
    return;
  }
  const q = quizQuestions[quizStep];
  content.innerHTML = `
    <h2 class="modal-title"><i class="ri-questionnaire-line" style="color:var(--primary-color)"></i> Career Quiz</h2>
    <p class="modal-subtitle">Question ${quizStep + 1} of ${quizQuestions.length}</p>
    <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${(quizStep / quizQuestions.length) * 100}%"></div></div>
    <h3 style="margin:1.5rem 0 1rem;font-size:1.1rem">${q.q}</h3>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `<button class="quiz-option" onclick="selectQuizAnswer(${i})">${opt}</button>`).join("")}
    </div>`;
}

function selectQuizAnswer(i) {
  quizAnswers.push(i);
  quizStep++;
  renderQuizQuestion();
}

function showQuizResult() {
  const tally = Array(6).fill(0);
  quizAnswers.forEach((a) => tally[a]++);
  const topIdx = tally.indexOf(Math.max(...tally));
  const result = quizCategories[topIdx];
  const descriptions = {
    Technology:
      "You're a natural problem-solver who loves building things. A career in Technology fits your logical and innovative mindset perfectly.",
    Design:
      "Your creativity and eye for aesthetics make Design your ideal path. You thrive turning ideas into beautiful experiences.",
    Finance:
      "Your analytical mind and love for numbers point strongly to Finance. You excel at complex data and smart decisions.",
    Sales:
      "Your persuasive personality and love for people make Sales the perfect match. You thrive in dynamic, people-focused roles.",
    Admin:
      "Your organisational skills and leadership qualities suit Admin and Management. You bring order and clarity to complex situations.",
    Logistics:
      "Your practical, hands-on approach makes Logistics your ideal field. You enjoy seeing the direct result of coordinated operations.",
  };
  document.getElementById("quiz-content").innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result-icon">🎯</div>
      <h2 class="modal-title">Your Best Career Match</h2>
      <div class="quiz-result-category">${result}</div>
      <p style="color:var(--text-light);line-height:1.7;margin-bottom:1.5rem">${descriptions[result]}</p>
      <div class="success-btns">
        <button class="btn" onclick="closeModal('quiz-modal'); openCareerPath()">View Career Path <i class="ri-road-map-line"></i></button>
        <button class="btn btn-outline" onclick="closeModal('quiz-modal'); openBrowseWithFilter('${result}')">Browse ${result} Jobs <i class="ri-briefcase-line"></i></button>
      </div>
      <button class="btn btn-ghost" onclick="startQuiz()" style="width:100%;justify-content:center;margin-top:.75rem">Retake Quiz <i class="ri-refresh-line"></i></button>
    </div>`;
}

function showSkeletons(gridId, count) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = Array(count)
    .fill(
      `
    <div class="skeleton-card">
      <div class="skeleton-header"><div class="skeleton skeleton-avatar"></div>
        <div style="flex:1"><div class="skeleton skeleton-line" style="width:60%"></div><div class="skeleton skeleton-line" style="width:40%"></div></div>
      </div>
      <div class="skeleton skeleton-line"></div>
      <div class="skeleton skeleton-line" style="width:80%"></div>
      <div class="skeleton skeleton-line" style="width:90%"></div>
      <div class="skeleton skeleton-line" style="width:60%"></div>
    </div>`,
    )
    .join("");
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  canvas.style.display = "block";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = [
    "#6a38ca",
    "#e63946",
    "#34a753",
    "#fbbc09",
    "#4680e7",
    "#f04a0c",
  ];
  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    r: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    tiltAngle: 0,
    tiltSpeed: Math.random() * 0.1 + 0.05,
    speed: Math.random() * 3 + 2,
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.tiltAngle += p.tiltSpeed;
      p.y += p.speed;
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.ellipse(
        p.x + Math.sin(p.tiltAngle) * 12,
        p.y,
        p.r,
        p.r * 0.4,
        p.tiltAngle,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    });
    frame++;
    if (frame < 180) requestAnimationFrame(draw);
    else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = "none";
    }
  }
  draw();
}

function openProfileModal() {
  if (!currentUser) return;
  const initials =
    `${currentUser.firstName[0] || ""}${currentUser.lastName[0] || ""}`.toUpperCase();
  document.getElementById("profile-modal-content").innerHTML = `
    <div class="profile-modal-header">
      <div class="profile-modal-avatar">${initials}</div>
      <div>
        <h2 class="modal-title">${currentUser.firstName} ${currentUser.lastName}</h2>
        <p class="modal-subtitle">${currentUser.email} &bull; ${currentUser.location || "Location not set"}</p>
      </div>
    </div>
    <div class="profile-sections">
      <div class="profile-section"><h4><i class="ri-user-line"></i> Personal Info</h4>
        <div class="profile-info-grid">
          <div><label>Phone</label><p>${currentUser.phone || "Not provided"}</p></div>
          <div><label>Location</label><p>${currentUser.location || "Not provided"}</p></div>
          <div><label>Date of Birth</label><p>${currentUser.dob || "Not provided"}</p></div>
          <div><label>Member Since</label><p>${currentUser.registeredAt ? new Date(currentUser.registeredAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : "N/A"}</p></div>
        </div>
      </div>
      <div class="profile-section"><h4><i class="ri-graduation-cap-line"></i> Education</h4>
        <div class="profile-info-grid">
          <div><label>School</label><p>${currentUser.school || "Not provided"}</p></div>
          <div><label>Course</label><p>${currentUser.course || "Not provided"}</p></div>
          <div><label>Graduation Year</label><p>${currentUser.gradYear || "Not provided"}</p></div>
          <div><label>Grade</label><p>${currentUser.grade || "Not provided"}</p></div>
        </div>
      </div>
      <div class="profile-section"><h4><i class="ri-briefcase-line"></i> Career Preferences</h4>
        <div class="profile-info-grid">
          <div><label>Category</label><p>${currentUser.category || "Not set"}</p></div>
          <div><label>Job Type</label><p>${currentUser.jobType || "Any"}</p></div>
          <div><label>Experience</label><p>${currentUser.experience === "0" ? "No experience" : currentUser.experience + "+ years"}</p></div>
        </div>
      </div>
      <div class="profile-section"><h4><i class="ri-star-line"></i> Skills</h4>
        <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem">
          ${(currentUser.skills || []).map((s) => `<span class="skill-chip have"><i class="ri-check-line"></i>${s}</span>`).join("") || "<p style='color:var(--text-light)'>No skills added yet.</p>"}
        </div>
      </div>
      ${currentUser.bio ? `<div class="profile-section"><h4><i class="ri-file-text-line"></i> Bio</h4><p style="color:var(--text-light);line-height:1.7;font-size:.93rem">${currentUser.bio}</p></div>` : ""}
      ${currentUser.cv ? `<div class="profile-section"><h4><i class="ri-file-paper-line"></i> CV / Resume</h4><div class="file-upload-preview" style="display:flex;background:var(--primary-light)"><i class="ri-file-paper-line"></i><span class="file-name" style="color:var(--primary-color)">${currentUser.cv.name}</span></div></div>` : ""}
    </div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem">
      <button class="btn" onclick="closeModal('profile-modal'); openCareerPath()">View Career Path <i class="ri-road-map-line"></i></button>
      <button class="btn btn-outline" onclick="closeModal('profile-modal'); openPage('tracker-page')">My Applications <i class="ri-list-check"></i></button>
    </div>`;
  openModal("profile-modal");
}

function getRoadmapSteps(user) {
  const exp = parseInt(user.experience || "0");
  const maps = {
    Technology: [
      {
        icon: "🎓",
        level: "Entry Level",
        title: "Junior Developer",
        desc: "Build foundational coding skills and contribute to small features.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "💻",
        level: "Mid Level",
        title: "Software Developer",
        desc: "Own features end-to-end and deepen your specialisation.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "🚀",
        level: "Senior Level",
        title: "Senior Engineer",
        desc: "Lead architectural decisions and mentor junior developers.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "Engineering Lead",
        desc: "Shape company-wide technical vision and build elite teams.",
        time: "8+ years",
        current: false,
      },
    ],
    Design: [
      {
        icon: "🎨",
        level: "Entry Level",
        title: "Junior Designer",
        desc: "Learn design tools and build your portfolio.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "✏️",
        level: "Mid Level",
        title: "UX/UI Designer",
        desc: "Lead design for products and conduct user research independently.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "🌟",
        level: "Senior Level",
        title: "Senior Designer",
        desc: "Drive design systems and mentor junior designers.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "Head of Design",
        desc: "Own the design vision across the entire product and brand.",
        time: "8+ years",
        current: false,
      },
    ],
    Marketing: [
      {
        icon: "📢",
        level: "Entry Level",
        title: "Marketing Coordinator",
        desc: "Support campaigns and learn analytics tools.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "📈",
        level: "Mid Level",
        title: "Marketing Manager",
        desc: "Lead campaigns and manage budgets independently.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "🚀",
        level: "Senior Level",
        title: "Senior Marketing Mgr",
        desc: "Define strategy across channels and lead a team.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "CMO",
        desc: "Own the full marketing function and drive revenue strategy.",
        time: "8+ years",
        current: false,
      },
    ],
    Finance: [
      {
        icon: "📊",
        level: "Entry Level",
        title: "Junior Analyst",
        desc: "Assist with financial reports and data analysis.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "💰",
        level: "Mid Level",
        title: "Financial Analyst",
        desc: "Build models and deliver forecasts and investment recommendations.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "🏦",
        level: "Senior Level",
        title: "Senior Finance Manager",
        desc: "Lead financial planning and manage a team of analysts.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "CFO",
        desc: "Own financial strategy across the entire organisation.",
        time: "8+ years",
        current: false,
      },
    ],
    Sales: [
      {
        icon: "🤝",
        level: "Entry Level",
        title: "Sales Representative",
        desc: "Learn the sales process and build client relationships.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "🎯",
        level: "Mid Level",
        title: "Account Executive",
        desc: "Own key accounts and consistently hit revenue targets.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "🌍",
        level: "Senior Level",
        title: "Sales Manager",
        desc: "Manage a team and develop strategies to grow market share.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "VP of Sales",
        desc: "Drive company-wide revenue growth and lead the entire sales org.",
        time: "8+ years",
        current: false,
      },
    ],
    Admin: [
      {
        icon: "📋",
        level: "Entry Level",
        title: "Admin Assistant",
        desc: "Support daily operations and learn business processes.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "🗂️",
        level: "Mid Level",
        title: "Operations Manager",
        desc: "Streamline processes and manage cross-functional projects.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "👔",
        level: "Senior Level",
        title: "Senior Operations Mgr",
        desc: "Lead operational strategy and manage a team.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "COO",
        desc: "Oversee all company operations and drive organisational efficiency.",
        time: "8+ years",
        current: false,
      },
    ],
    Logistics: [
      {
        icon: "📦",
        level: "Entry Level",
        title: "Logistics Coordinator",
        desc: "Manage shipments and support daily supply chain operations.",
        time: "0–2 years",
        current: exp <= 1,
      },
      {
        icon: "🚛",
        level: "Mid Level",
        title: "Supply Chain Analyst",
        desc: "Optimise logistics processes and manage vendor relationships.",
        time: "2–5 years",
        current: exp >= 2 && exp <= 4,
      },
      {
        icon: "⚙️",
        level: "Senior Level",
        title: "Supply Chain Manager",
        desc: "Lead procurement strategy and oversee the full supply chain.",
        time: "5–8 years",
        current: exp >= 5,
      },
      {
        icon: "🏆",
        level: "Leadership",
        title: "Supply Chain Director",
        desc: "Shape global logistics strategy and lead large-scale operations.",
        time: "8+ years",
        current: false,
      },
    ],
  };
  return maps[user.category] || maps["Technology"];
}

function getLearningResources(category) {
  const resources = {
    Technology: [
      {
        title: "The Odin Project",
        platform: "Free Online",
        type: "Full Curriculum",
        icon: "🌐",
        url: "https://www.theodinproject.com",
      },
      {
        title: "CS50 – Intro to CS",
        platform: "Harvard / edX",
        type: "Free Course",
        icon: "🎓",
        url: "https://cs50.harvard.edu",
      },
      {
        title: "freeCodeCamp",
        platform: "Free Online",
        type: "Certifications",
        icon: "💻",
        url: "https://www.freecodecamp.org",
      },
      {
        title: "AWS Cloud Practitioner",
        platform: "Amazon AWS",
        type: "Certification",
        icon: "☁️",
        url: "https://aws.amazon.com/training",
      },
    ],
    Design: [
      {
        title: "Google UX Design Certificate",
        platform: "Coursera",
        type: "Certificate",
        icon: "🎨",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
      },
      {
        title: "Figma for Beginners",
        platform: "YouTube",
        type: "Free Course",
        icon: "🖌️",
        url: "https://www.youtube.com/results?search_query=figma+tutorial",
      },
      {
        title: "Interaction Design Foundation",
        platform: "IDF",
        type: "Membership",
        icon: "📐",
        url: "https://www.interaction-design.org",
      },
      {
        title: "Canva Design School",
        platform: "Canva",
        type: "Free Course",
        icon: "✏️",
        url: "https://www.canva.com/learn/design",
      },
    ],
    Marketing: [
      {
        title: "Google Digital Marketing Cert",
        platform: "Google",
        type: "Free Certificate",
        icon: "📢",
        url: "https://skillshop.google.com",
      },
      {
        title: "HubSpot Marketing Cert",
        platform: "HubSpot Academy",
        type: "Free Certificate",
        icon: "📈",
        url: "https://academy.hubspot.com",
      },
      {
        title: "Meta Social Media Marketing",
        platform: "Coursera",
        type: "Certificate",
        icon: "📱",
        url: "https://www.coursera.org/professional-certificates/facebook-social-media-marketing",
      },
      {
        title: "SEO Fundamentals",
        platform: "SEMrush Academy",
        type: "Free Course",
        icon: "🔍",
        url: "https://www.semrush.com/academy",
      },
    ],
    Finance: [
      {
        title: "Financial Modelling (CFI)",
        platform: "CFI",
        type: "Certificate",
        icon: "💰",
        url: "https://corporatefinanceinstitute.com",
      },
      {
        title: "Excel for Finance",
        platform: "Coursera",
        type: "Course",
        icon: "📊",
        url: "https://www.coursera.org/courses?query=excel%20finance",
      },
      {
        title: "CFA Institute Learning",
        platform: "CFA Institute",
        type: "Exam Prep",
        icon: "🏦",
        url: "https://www.cfainstitute.org",
      },
      {
        title: "Bloomberg Market Concepts",
        platform: "Bloomberg",
        type: "Free Course",
        icon: "📉",
        url: "https://www.bloomberg.com/professional/product/bloomberg-market-concepts",
      },
    ],
    Sales: [
      {
        title: "Inbound Sales by HubSpot",
        platform: "HubSpot Academy",
        type: "Free Certificate",
        icon: "🤝",
        url: "https://academy.hubspot.com/courses/inbound-sales",
      },
      {
        title: "Salesforce Trailhead",
        platform: "Salesforce",
        type: "Free Learning",
        icon: "⚡",
        url: "https://trailhead.salesforce.com",
      },
      {
        title: "LinkedIn Sales Navigator",
        platform: "LinkedIn",
        type: "Certification",
        icon: "🎯",
        url: "https://business.linkedin.com/sales-solutions/sales-navigator",
      },
      {
        title: "Negotiation Mastery",
        platform: "Harvard Online",
        type: "Course",
        icon: "🌟",
        url: "https://online.hbs.edu/courses/negotiation-mastery",
      },
    ],
    Admin: [
      {
        title: "Google Project Mgmt Cert",
        platform: "Coursera",
        type: "Certificate",
        icon: "🗂️",
        url: "https://www.coursera.org/professional-certificates/google-project-management",
      },
      {
        title: "CIPD HR Fundamentals",
        platform: "CIPD",
        type: "Qualification",
        icon: "👔",
        url: "https://www.cipd.org",
      },
      {
        title: "Agile & Scrum",
        platform: "Scrum.org",
        type: "Certification",
        icon: "🔄",
        url: "https://www.scrum.org",
      },
      {
        title: "Microsoft 365 Learning",
        platform: "Microsoft",
        type: "Free Learning",
        icon: "💼",
        url: "https://learn.microsoft.com",
      },
    ],
    Logistics: [
      {
        title: "Supply Chain Mgmt (MIT)",
        platform: "edX",
        type: "Certificate",
        icon: "🚛",
        url: "https://www.edx.org/course/supply-chain-analytics",
      },
      {
        title: "CIPS Procurement",
        platform: "CIPS",
        type: "Qualification",
        icon: "📦",
        url: "https://www.cips.org",
      },
      {
        title: "Lean Six Sigma",
        platform: "ASQ",
        type: "Certification",
        icon: "⚙️",
        url: "https://asq.org/cert/six-sigma-green-belt",
      },
      {
        title: "SAP Logistics Basics",
        platform: "SAP Open",
        type: "Free Course",
        icon: "🏭",
        url: "https://open.sap.com",
      },
    ],
  };
  return resources[category] || resources["Technology"];
}
