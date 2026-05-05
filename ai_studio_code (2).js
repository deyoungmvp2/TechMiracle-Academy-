// app.js
const coursesData =[
  // FREE COURSES
  { id: 1, title: "Introduction to HTML & CSS", desc: "Beginner web design basics. Start here.", price: 0, students: 1240, locked: false },
  { id: 2, title: "How the Internet Works", desc: "Networking fundamentals every dev must know.", price: 0, students: 890, locked: false },
  { id: 3, title: "Introduction to AI", desc: "What is Artificial Intelligence? A basic guide.", price: 0, students: 1500, locked: false },
  { id: 4, title: "Basic Linux Commands", desc: "Terminal basics for absolute beginners.", price: 0, students: 780, locked: false },
  { id: 5, title: "What is Cybersecurity?", desc: "Overview and career paths in cyber.", price: 0, students: 1120, locked: false },
  { id: 6, title: "Learn AI Video Animation", desc: "Create awesome videos using AI tools.", price: 0, students: 950, locked: false },
  { id: 7, title: "Become a Content Creator", desc: "Monetize your tech skills via content.", price: 0, students: 630, locked: false },
  { id: 8, title: "How to Use AI & Make Money", desc: "Freelance strategies using ChatGPT.", price: 0, students: 2000, locked: false },
  { id: 9, title: "Start a Graphic Design Biz", desc: "Freelancing online and offline.", price: 0, students: 400, locked: false },
  { id: 10, title: "Master AI in Programming", desc: "Use AI to write code faster.", price: 0, students: 1300, locked: false },
  // PAID COURSES (₦2000 / ~$2)
  { id: 11, title: "How to Hack: Ethical Hacking Full Course", desc: "Tools, techniques, Kali Linux, pentesting.", price: 2000, students: 450, locked: true },
  { id: 12, title: "Hacking Tools Masterclass", desc: "Nmap, Metasploit, Burp Suite, Wireshark.", price: 2000, students: 380, locked: true },
  { id: 13, title: "Full Stack Web Development", desc: "HTML, CSS, JS, Node.js, MongoDB, APIs.", price: 2000, students: 510, locked: true },
  { id: 14, title: "Machine Learning & AI", desc: "Python, TensorFlow, neural networks.", price: 2000, students: 300, locked: true },
  { id: 15, title: "UI/UX Design Mastery", desc: "Figma, design principles, prototyping.", price: 2000, students: 620, locked: true },
  { id: 16, title: "Tech & AI Tools for Beginners", desc: "Advanced usage of ChatGPT, Notion AI, Canva.", price: 2000, students: 890, locked: true }
];

// Typewriter Effect
const typewriterWords = ["Learn to Hack", "Master AI", "Become a Full Stack Dev", "Learn UI/UX Design"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const element = document.querySelector(".typewriter-text");
  if (!element) return;
  const currentWord = typewriterWords[wordIndex];
  
  if (isDeleting) { element.textContent = currentWord.substring(0, charIndex - 1); charIndex--; }
  else { element.textContent = currentWord.substring(0, charIndex + 1); charIndex++; }

  let typingSpeed = isDeleting ? 50 : 100;
  
  if (!isDeleting && charIndex === currentWord.length) { typingSpeed = 2000; isDeleting = true; }
  else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % typewriterWords.length; typingSpeed = 500; }
  
  setTimeout(typeEffect, typingSpeed);
}
document.addEventListener("DOMContentLoaded", typeEffect);

// Auth Setup
function initAuth() {
  if (!localStorage.getItem("users")) { localStorage.setItem("users", JSON.stringify([])); }
  if (!localStorage.getItem("transactions")) { localStorage.setItem("transactions", JSON.stringify([])); }
  updateNavbar();
}
initAuth();

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser"));
}

function updateNavbar() {
  const user = getCurrentUser();
  const navLinks = document.getElementById("auth-nav");
  if(navLinks) {
    if (user) {
      navLinks.innerHTML = `<a href="dashboard-student.html">Dashboard</a> <button class="btn-neon" onclick="logout()">Logout</button>`;
    } else {
      navLinks.innerHTML = `<a href="login.html">Login</a> <a href="register.html" class="btn-neon">Register</a>`;
    }
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// Render Courses Utility
function renderCourses(containerId, filterType = "all", limit = 100) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  let filtered = coursesData;
  if (filterType === "free") filtered = coursesData.filter(c => c.price === 0);
  if (filterType === "paid") filtered = coursesData.filter(c => c.price > 0);
  
  filtered.slice(0, limit).forEach(course => {
    const isPaid = course.price > 0;
    const priceText = isPaid ? `₦${course.price.toLocaleString()} (~$2)` : "FREE";
    const lockHtml = isPaid ? `<div class="lock-icon">🔒</div>` : "";
    
    container.innerHTML += `
      <div class="card">
        ${lockHtml}
        <h3>${course.title}</h3>
        <p>${course.desc}</p>
        <span class="price-tag">${priceText}</span>
        <span class="progress-text">👨‍🎓 ${course.students.toLocaleString()}+ students enrolled</span>
        <button class="btn-neon" style="width:100%" onclick="window.location.href='course-detail.html?id=${course.id}'">${isPaid ? "Unlock Course" : "Start Learning"}</button>
      </div>
    `;
  });
}

// FAQ Toggle
function setupFAQ() {
  const faqs = document.querySelectorAll(".faq-item");
  faqs.forEach(faq => {
    faq.addEventListener("click", () => {
      faq.classList.toggle("active");
    });
  });
}
document.addEventListener("DOMContentLoaded", setupFAQ);