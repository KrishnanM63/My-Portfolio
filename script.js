document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Theme Toggle
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    localStorage.setItem("portfolio-theme", theme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Mobile Menu Toggle
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Rotating Role Subtitle
  const roleElement = document.getElementById("typedRole");
  const roles = [
    "Software Developer — C# • VB.NET • SQL",
    ".NET WinForms & Business Application Developer",
    "SQL Developer (Oracle SQL • MySQL • SQLite)",
    "Python & Django Full-Stack Trained"
  ];
  let roleIndex = 0;

  if (roleElement) {
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleElement.style.opacity = "0";
      setTimeout(() => {
        roleElement.textContent = roles[roleIndex];
        roleElement.style.opacity = "1";
      }, 200);
    }, 3200);
    roleElement.style.transition = "opacity 0.2s ease";
  }

  // Project Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Copy Email
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = "Failed";
    }
  });

  // Contact Form -> Direct Email via FormSubmit (no Gmail/Outlook redirect)
  const copyMessageBtn = document.getElementById("copyMessageBtn");
  const submitBtn = document.getElementById("submitBtn");

  function getFormValues() {
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    return { name, email, message };
  }

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const { name, email, message } = getFormValues();

    if (!name || !email || !message) {
      formFeedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (window.location.protocol === "file:") {
      formFeedback.textContent =
        "Direct email sending works once hosted (e.g. Vercel, GitHub Pages, or Live Server).";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formFeedback.textContent = "";

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/krishnan.devpython46112121@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Inquiry from ${name}`,
            _captcha: "false"
          })
        }
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      formFeedback.textContent =
        "Message sent successfully to Krishnan! (First-time setup: check your inbox to activate FormSubmit.)";
      contactForm.reset();
    } catch {
      formFeedback.textContent =
        "Could not send right now. Please use Copy Message or email krishnan.devpython46112121@gmail.com directly.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });

  copyMessageBtn?.addEventListener("click", async () => {
    const { name, email, message } = getFormValues();
    if (!name || !email || !message) {
      formFeedback.textContent = "Fill in your name, email, and message first to copy.";
      return;
    }

    const formatted = `To: krishnan.devpython46112121@gmail.com\nSubject: Portfolio Inquiry from ${name}\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      formFeedback.textContent = "Message copied! You can paste it into any email app.";
    } catch {
      formFeedback.textContent = "Could not copy automatically. Please copy manually.";
    }
  });

  // Scroll Reveal
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});
