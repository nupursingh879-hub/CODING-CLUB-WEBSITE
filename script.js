
const hamburger = document.getElementById("hamburger");
const navigation = document.getElementById("navigation");

hamburger.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(open));
  hamburger.textContent = open ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.textContent = "☰";
  });
});

// Resource level filters
const filterButtons = document.querySelectorAll(".filter");
const resourceCards = document.querySelectorAll(".resource-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const level = button.dataset.filter;

    resourceCards.forEach(card => {
      card.hidden = level !== "all" && card.dataset.level !== level;
    });
  });
});

// Event registration buttons
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

document.querySelectorAll(".register-btn[data-event]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("join").scrollIntoView({
      behavior: "smooth"
    });

    showToast(
      `${button.dataset.event}: complete the form to register your interest.`
    );
  });
});

// Registration form validation
const form = document.getElementById("joinForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", event => {
  event.preventDefault();

  message.classList.remove("error");

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const erp = document.getElementById("erp").value.trim();
  const branch = document.getElementById("branch").value;
  const year = document.getElementById("year").value;

  if (!name || !email || !erp || !branch || !year) {
    message.textContent = "Please complete all fields.";
    message.classList.add("error");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    message.textContent = "Please enter a valid email address.";
    message.classList.add("error");
    return;
  }

  if (erp.length < 4) {
    message.textContent = "Please check your ERP ID.";
    message.classList.add("error");
    return;
  }

  message.textContent =
    `Thank you, ${name}! Your details passed the demo validation.`;

  form.reset();
});

// Automatic copyright year
document.getElementById("currentYear").textContent =
  new Date().getFullYear();
