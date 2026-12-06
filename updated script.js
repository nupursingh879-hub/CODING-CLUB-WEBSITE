// ============================================================
// Coding Club Website - script.js
// Beginner-friendly: each part does one job.
// ============================================================

// ---------- 1. EVENT DATA ----------
// To add a new event, add one more line to this list.
// Date format: "YYYY-MM-DD"
var events = [
  { title: "HTML & CSS from scratch", date: "2026-12-12", level: "Beginner", place: "Computer Lab 2", about: "Build and publish your first web page. No experience needed." },
  { title: "Git and GitHub in an hour", date: "2026-12-19", level: "Beginner", place: "Computer Lab 2", about: "Save your work, undo mistakes and share projects with the club." },
  { title: "JavaScript mini-games", date: "2027-01-09", level: "Intermediate", place: "Computer Lab 2", about: "Make a small game with JavaScript and show it to the club." }
];

var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];


// ---------- 2. SHOW EVENTS (uses a loop) ----------
function showEvents() {
  var list = document.getElementById("event-list");
  var tableBody = document.getElementById("timetable-body");
  var eventSelect = document.getElementById("event-choice");

  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    var d = new Date(ev.date + "T14:00:00");

    // Event card
    var card = document.createElement("div");
    card.className = "event";
    card.innerHTML =
      '<div class="event-date"><span class="day">' + d.getDate() + '</span>' +
      '<span class="month">' + monthNames[d.getMonth()] + '</span></div>' +
      '<div><h3>' + ev.title + '</h3>' +
      '<p>' + ev.about + '</p>' +
      '<p class="muted small">Saturday, 2:00 pm, ' + ev.place + '</p>' +
      '<button class="btn" data-index="' + i + '">Register</button></div>';
    list.appendChild(card);

    // Table row
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + d.getDate() + " " + monthNames[d.getMonth()] + " " + d.getFullYear() + "</td>" +
      "<td>" + ev.title + "</td><td>" + ev.level + "</td><td>" + ev.place + "</td>";
    tableBody.appendChild(row);

    // Option in the join form
    var option = document.createElement("option");
    option.value = ev.title;
    option.textContent = ev.title;
    eventSelect.appendChild(option);
  }

  // Register buttons
  var buttons = list.getElementsByTagName("button");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].addEventListener("click", registerClicked);
  }
}

// When Register is clicked: pick the event in the form, show an alert, scroll to the form
function registerClicked(event) {
  var index = event.target.getAttribute("data-index");
  var chosen = events[index];

  document.getElementById("event-choice").value = chosen.title;
  alert("You chose: " + chosen.title + "\nPlease fill in the form to save your seat.");
  document.getElementById("join").scrollIntoView();
  document.getElementById("name").focus();
}


// ---------- 3. NEXT EVENT CARD AND COUNTDOWN (calculation + conditions) ----------
function showNextEvent() {
  var box = document.getElementById("next-event-box");
  var countdown = document.getElementById("countdown");
  var today = new Date();
  var next = null;

  // Find the first event that has not happened yet
  for (var i = 0; i < events.length; i++) {
    var eventDate = new Date(events[i].date + "T23:59:59");
    if (eventDate >= today) {
      next = events[i];
      break;
    }
  }

  if (next === null) {
    box.textContent = "// No upcoming events right now.\n// Check back soon!";
    countdown.textContent = "";
    return;
  }

  box.textContent =
    "// Next up\n" +
    "const event = {\n" +
    '  title: "' + next.title + '",\n' +
    '  date: "' + next.date + '",\n' +
    '  where: "' + next.place + '",\n' +
    '  level: "' + next.level + '"\n' +
    "};";

  // Days left = difference in milliseconds / milliseconds in one day
  var msPerDay = 1000 * 60 * 60 * 24;
  var startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  var startOfEvent = new Date(next.date + "T00:00:00");
  var daysLeft = Math.round((startOfEvent - startOfToday) / msPerDay);

  if (daysLeft === 0) {
    countdown.textContent = "Today!";
  } else if (daysLeft === 1) {
    countdown.textContent = "Tomorrow!";
  } else {
    countdown.textContent = daysLeft + " days to go";
  }
}


// ---------- 4. MOBILE MENU ----------
function setupMenu() {
  var button = document.getElementById("menu-button");
  var nav = document.getElementById("main-nav");

  button.addEventListener("click", function () {
    nav.classList.toggle("open");
  });

  // Close the menu after a link is clicked
  var links = nav.getElementsByTagName("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      nav.classList.remove("open");
    });
  }
}


// ---------- 5. RESOURCE FILTER ----------
function setupFilter() {
  var buttons = document.getElementsByClassName("filter-btn");
  var items = document.getElementsByClassName("resource");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      var level = this.getAttribute("data-level");

      // Mark the clicked button as active
      for (var b = 0; b < buttons.length; b++) {
        buttons[b].classList.remove("active");
      }
      this.classList.add("active");

      // Show or hide each resource
      for (var k = 0; k < items.length; k++) {
        if (level === "all" || items[k].getAttribute("data-level") === level) {
          items[k].style.display = "block";
        } else {
          items[k].style.display = "none";
        }
      }
    });
  }
}


// ---------- 6. FAQ ACCORDION ----------
function setupFaq() {
  var questions = document.getElementsByClassName("faq-question");

  for (var i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function () {
      this.parentElement.classList.toggle("open");
    });
  }
}


// ---------- 7. FORM VALIDATION ----------
// Show an error under a field, or clear it
function setError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var errorBox = document.getElementById(fieldId + "-error");
  errorBox.textContent = message;

  if (message === "") {
    field.classList.remove("invalid");
  } else {
    field.classList.add("invalid");
  }
}

function checkForm() {
  var allGood = true;

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var erp = document.getElementById("erp").value.trim().toUpperCase();
  var year = document.getElementById("year").value;

  // Name: must not be empty and at least 2 letters
  if (name.length < 2) {
    setError("name", "Please enter your full name.");
    allGood = false;
  } else {
    setError("name", "");
  }

  // Email: simple pattern check (text @ text . text)
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email, like you@example.com.");
    allGood = false;
  } else {
    setError("email", "");
  }

  // ERP ID: 4 digits + 4 letters + 3 digits, like 0261CSAI280
  var erpPattern = /^[0-9]{4}[A-Z]{4}[0-9]{3}$/;
  if (!erpPattern.test(erp)) {
    setError("erp", "ERP ID should look like 0261CSAI280.");
    allGood = false;
  } else {
    setError("erp", "");
  }

  // Year: one option must be chosen
  if (year === "") {
    setError("year", "Please choose your year.");
    allGood = false;
  } else {
    setError("year", "");
  }

  return allGood;
}

function setupForm() {
  var form = document.getElementById("join-form");
  var message = document.getElementById("form-message");

  form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    if (checkForm()) {
      var name = document.getElementById("name").value.trim();
      var chosenEvent = document.getElementById("event-choice").value;

      message.className = "form-message success";
      if (chosenEvent !== "") {
        message.textContent = "Thanks, " + name + "! You have joined and a seat is saved for " + chosenEvent + ".";
      } else {
        message.textContent = "Thanks, " + name + "! You have joined the Coding Club.";
      }
      alert("Form sent successfully!");
      form.reset();
    } else {
      message.className = "form-message";
      message.textContent = "Please fix the errors above and try again.";
    }
  });
}


// ---------- START EVERYTHING ----------
showEvents();
showNextEvent();
setupMenu();
setupFilter();
setupFaq();
setupForm();
