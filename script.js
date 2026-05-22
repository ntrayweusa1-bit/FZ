/* ============================================================
   FitZone – script.js
   Covers: variables, arrays, functions, if/else, switch,
           for/while loops, DOM access/manipulation, event handling
   ============================================================ */

/* ─── SHARED NAV: highlight active page link ──────────────── */
(function highlightActiveNav() {
  const links = document.querySelectorAll(".nav-link, .footer-link");
  const current = window.location.pathname.split("/").pop() || "index.html";
  links.forEach(function (link) {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
})();


/* ============================================================
   PAGE: MEMBERSHIP REGISTRATION  (membership.html)
   ============================================================ */
if (document.getElementById("registration-form")) {

  /* --- Data Arrays --- */
  const membershipTypes = ["basic", "pro", "elite"];
  const membershipPrices = { basic: "$29/month", pro: "$49/month", elite: "$79/month" };

  /* --- State variables --- */
  let selectedPlan = "";
  let selectedPayment = "credit-card";

  /* --- Plan selection --- */
  const planCards = document.querySelectorAll(".plan-card");
  planCards.forEach(function (card) {
    card.addEventListener("click", function () {
      selectedPlan = this.dataset.plan;
      planCards.forEach(function (c) { c.classList.remove("selected"); });
      this.classList.add("selected");
      // clear any plan error
      clearError("plan-error");
    });
  });

  /* --- Payment method toggle --- */
  const paymentRadios = document.querySelectorAll('input[name="payment"]');
  paymentRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      selectedPayment = this.value;
      toggleCreditCardFields();
    });
  });

  function toggleCreditCardFields() {
    const ccFields = document.getElementById("credit-card-fields");
    if (!ccFields) return;
    if (selectedPayment === "credit-card") {
      ccFields.style.display = "flex";
    } else {
      ccFields.style.display = "none";
    }
  }

  /* Initialize payment display */
  toggleCreditCardFields();


  /* ── VALIDATION HELPERS ─────────────────────────────────── */

  function showError(id, message) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = message;
      el.style.display = "block";
    }
  }

  function clearError(id) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = "";
      el.style.display = "none";
    }
  }

  function isValidEmail(email) {
    // Basic email regex
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function isValidPhone(phone) {
    // Accepts: (555) 123-4567 | 555-123-4567 | 5551234567 | +1-555-123-4567
    const re = /^(\+1[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}$/;
    return re.test(phone.trim());
  }

  function isValidAge(age) {
    const num = parseInt(age, 10);
    return !isNaN(num) && num >= 13 && num <= 100;
  }

  function isValidCardNumber(num) {
    const digits = num.replace(/\s/g, "");
    return /^\d{16}$/.test(digits);
  }

  function isValidExpiry(exp) {
    return /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp);
  }

  function isValidCVV(cvv) {
    return /^\d{3,4}$/.test(cvv);
  }


  /* ── MAIN VALIDATION FUNCTION ───────────────────────────── */

  function validateForm() {
    // Array to collect error ids so we can loop through and clear them first
    const errorIds = [
      "name-error", "email-error", "phone-error", "age-error",
      "goals-error", "plan-error", "terms-error",
      "emergency-error", "dob-error",
      "card-number-error", "expiry-error", "cvv-error"
    ];

    // Loop: clear all errors
    for (let i = 0; i < errorIds.length; i++) {
      clearError(errorIds[i]);
    }

    let isValid = true;
    const errors = []; // collect error messages for summary

    // --- Full Name ---
    const name = document.getElementById("full-name").value.trim();
    if (name === "") {
      showError("name-error", "Full name is required.");
      errors.push("Full name");
      isValid = false;
    } else if (name.split(" ").length < 2) {
      showError("name-error", "Please enter your first and last name.");
      errors.push("Full name (first & last)");
      isValid = false;
    }

    // --- Email ---
    const email = document.getElementById("email").value.trim();
    if (email === "") {
      showError("email-error", "Email address is required.");
      errors.push("Email");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("email-error", "Please enter a valid email (e.g. name@example.com).");
      errors.push("Email format");
      isValid = false;
    }

    // --- Phone ---
    const phone = document.getElementById("phone").value.trim();
    if (phone === "") {
      showError("phone-error", "Phone number is required.");
      errors.push("Phone");
      isValid = false;
    } else if (!isValidPhone(phone)) {
      showError("phone-error", "Enter a valid phone number (e.g. (555) 123-4567).");
      errors.push("Phone format");
      isValid = false;
    }

    // --- Age ---
    const age = document.getElementById("age").value.trim();
    if (age === "") {
      showError("age-error", "Age is required.");
      errors.push("Age");
      isValid = false;
    } else if (!isValidAge(age)) {
      showError("age-error", "Age must be a number between 13 and 100.");
      errors.push("Age range");
      isValid = false;
    }

    // --- Fitness Goals ---
    const goals = document.getElementById("fitness-goals").value.trim();
    if (goals === "") {
      showError("goals-error", "Please describe your fitness goals.");
      errors.push("Fitness goals");
      isValid = false;
    } else if (goals.length < 10) {
      showError("goals-error", "Please provide at least 10 characters.");
      errors.push("Fitness goals length");
      isValid = false;
    }

    // --- Plan selection (uses selectedPlan variable) ---
    if (selectedPlan === "") {
      showError("plan-error", "Please select a membership plan.");
      errors.push("Membership plan");
      isValid = false;
    }

    // --- Emergency Contact (extra field 1) ---
    const emergency = document.getElementById("emergency-contact").value.trim();
    if (emergency === "") {
      showError("emergency-error", "Emergency contact is required.");
      errors.push("Emergency contact");
      isValid = false;
    }

    // --- Date of Birth (extra field 2) ---
    const dob = document.getElementById("date-of-birth").value;
    if (dob === "") {
      showError("dob-error", "Date of birth is required.");
      errors.push("Date of birth");
      isValid = false;
    }

    // --- Credit card fields (only if credit card selected) ---
    if (selectedPayment === "credit-card") {
      const cardNum = document.getElementById("card-number").value.trim();
      const expiry  = document.getElementById("expiry").value.trim();
      const cvv     = document.getElementById("cvv").value.trim();

      if (!isValidCardNumber(cardNum)) {
        showError("card-number-error", "Enter a valid 16-digit card number.");
        isValid = false;
      }
      if (!isValidExpiry(expiry)) {
        showError("expiry-error", "Enter expiry as MM/YY.");
        isValid = false;
      }
      if (!isValidCVV(cvv)) {
        showError("cvv-error", "Enter a 3 or 4 digit CVV.");
        isValid = false;
      }
    }

    // --- Terms checkbox ---
    const terms = document.getElementById("terms");
    if (!terms.checked) {
      showError("terms-error", "You must agree to the terms and conditions.");
      errors.push("Terms");
      isValid = false;
    }

    return { isValid, errors };
  }


  /* ── FORM SUBMISSION ────────────────────────────────────── */

  const form = document.getElementById("registration-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const result = validateForm();

    if (result.isValid) {
      // Use switch to show a plan-specific success message
      let planMsg = "";
      switch (selectedPlan) {
        case "basic":
          planMsg = "Your Basic membership ($29/month) is confirmed!";
          break;
        case "pro":
          planMsg = "Your Pro membership ($49/month) is confirmed!";
          break;
        case "elite":
          planMsg = "Your Elite membership ($79/month) is confirmed!";
          break;
        default:
          planMsg = "Your membership is confirmed!";
      }

      showSuccessModal(
        document.getElementById("full-name").value.trim(),
        planMsg
      );
    } else {
      // Scroll to first error
      const firstError = document.querySelector(".error-msg[style='display: block;']");
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  /* --- Reset clears plan selection too --- */
  form.addEventListener("reset", function () {
    selectedPlan = "";
    planCards.forEach(function (c) { c.classList.remove("selected"); });
    selectedPayment = "credit-card";
    toggleCreditCardFields();
    // Clear all error messages
    const allErrors = document.querySelectorAll(".error-msg");
    allErrors.forEach(function (el) { el.style.display = "none"; el.textContent = ""; });
  });

  /* --- Success modal --- */
  function showSuccessModal(name, planMsg) {
    const modal = document.getElementById("success-modal");
    document.getElementById("success-name").textContent = name;
    document.getElementById("success-plan").textContent = planMsg;
    modal.style.display = "flex";
  }

  const successClose = document.getElementById("success-close");
  if (successClose) {
    successClose.addEventListener("click", function () {
      document.getElementById("success-modal").style.display = "none";
      document.getElementById("registration-form").reset();
    });
  }

}  // end membership page block


/* ============================================================
   PAGE: CREATIVITY PAGE  (creativity.html)
   ============================================================ */
if (document.getElementById("creativity-page")) {

  /* ── FEATURE 1: Workout of the Day Generator ─────────────
     Uses: arrays, functions, loops, DOM manipulation, Math.random
  ────────────────────────────────────────────────────────── */

  // Arrays of workout data
  const warmups = [
    "5 min light jog on treadmill",
    "3 min jumping jacks",
    "5 min dynamic stretching",
    "2 min high knees",
    "5 min stationary bike (easy)"
  ];

  const exercises = [
    { name: "Push-Ups",        sets: 3, reps: "15",   rest: "45s",  type: "Strength" },
    { name: "Squats",          sets: 4, reps: "12",   rest: "60s",  type: "Strength" },
    { name: "Burpees",         sets: 3, reps: "10",   rest: "60s",  type: "HIIT" },
    { name: "Plank Hold",      sets: 3, reps: "45s",  rest: "30s",  type: "Core" },
    { name: "Jump Lunges",     sets: 3, reps: "10ea", rest: "60s",  type: "HIIT" },
    { name: "Dumbbell Rows",   sets: 4, reps: "12",   rest: "45s",  type: "Strength" },
    { name: "Mountain Climbers",sets: 3,reps: "20",   rest: "45s",  type: "HIIT" },
    { name: "Deadlifts",       sets: 3, reps: "10",   rest: "90s",  type: "Strength" },
    { name: "Box Jumps",       sets: 3, reps: "8",    rest: "60s",  type: "Power" },
    { name: "Bicycle Crunches",sets: 3, reps: "20",   rest: "30s",  type: "Core" },
    { name: "Kettlebell Swings",sets:4, reps: "15",   rest: "60s",  type: "Power" },
    { name: "Tricep Dips",     sets: 3, reps: "12",   rest: "45s",  type: "Strength" },
    { name: "High Knees",      sets: 3, reps: "30s",  rest: "30s",  type: "Cardio" },
    { name: "Lateral Raises",  sets: 3, reps: "12",   rest: "45s",  type: "Strength" },
    { name: "Russian Twists",  sets: 3, reps: "20",   rest: "30s",  type: "Core" }
  ];

  const cooldowns = [
    "5 min slow walk",
    "5 min full-body static stretching",
    "Child's pose & hip flexor stretch (3 min)",
    "Foam rolling – legs & back (5 min)",
    "Seated hamstring & quad stretch (3 min)"
  ];

  const workoutNames = [
    "Power Hour", "Iron Will", "Beast Mode", "Cardio Crusher",
    "Full Throttle", "Core Blast", "Sweat Factory", "The Grind",
    "Maximum Effort", "No Days Off"
  ];

  function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Pick N unique random exercises using a while loop
  function getRandomExercises(count) {
    const picked = [];
    const pool = exercises.slice(); // copy array
    let i = 0;
    while (picked.length < count && pool.length > 0) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
      i++;
    }
    return picked;
  }

  function generateWorkout() {
    const btn = document.getElementById("generate-btn");
    btn.textContent = "Generating…";
    btn.disabled = true;

    setTimeout(function () {
      const name     = getRandomItem(workoutNames);
      const warmup   = getRandomItem(warmups);
      const cooldown = getRandomItem(cooldowns);
      const count    = Math.floor(Math.random() * 3) + 4; // 4–6 exercises
      const workout  = getRandomExercises(count);

      // Update heading
      document.getElementById("wod-name").textContent = "Today's Workout: " + name;

      // Warmup
      document.getElementById("wod-warmup").textContent = warmup;

      // Build exercise list using a for loop
      const list = document.getElementById("wod-exercise-list");
      list.innerHTML = "";
      for (let i = 0; i < workout.length; i++) {
        const ex = workout[i];
        const li = document.createElement("li");
        li.className = "wod-exercise-item";
        li.innerHTML =
          '<span class="wod-num">' + (i + 1) + '</span>' +
          '<div class="wod-ex-info">' +
            '<strong>' + ex.name + '</strong>' +
            '<span class="wod-badge wod-badge-' + ex.type.toLowerCase() + '">' + ex.type + '</span>' +
          '</div>' +
          '<div class="wod-ex-detail">' +
            ex.sets + ' sets × ' + ex.reps +
            ' &nbsp;|&nbsp; rest ' + ex.rest +
          '</div>';
        list.appendChild(li);
      }

      // Cooldown
      document.getElementById("wod-cooldown").textContent = cooldown;

      // Show result section
      document.getElementById("wod-result").style.display = "block";

      btn.textContent = "Generate New Workout";
      btn.disabled = false;
    }, 500);
  }

  const generateBtn = document.getElementById("generate-btn");
  if (generateBtn) {
    generateBtn.addEventListener("click", generateWorkout);
  }


  /* ── FEATURE 2: Promotion Countdown Timer ────────────────
     Uses: variables, functions, setInterval, DOM manipulation,
           if/else, date arithmetic
  ────────────────────────────────────────────────────────── */

  // Promotions array – each has a name, end date, and description
  const promotions = [
    {
      name: "Summer Kickoff Sale",
      description: "Get 30% off your first 3 months — all plans!",
      endDate: new Date(new Date().getFullYear(), 5, 30, 23, 59, 59) // June 30
    },
    {
      name: "Refer-a-Friend Bonus",
      description: "Bring a friend and both get a free month of Pro.",
      endDate: new Date(new Date().getFullYear(), 6, 15, 23, 59, 59) // July 15
    },
    {
      name: "Back-to-School Deal",
      description: "Students get 20% off Elite membership year-round.",
      endDate: new Date(new Date().getFullYear(), 8, 1, 23, 59, 59)  // Sep 1
    }
  ];

  let currentPromoIndex = 0;
  let countdownInterval = null;

  function updateCountdown() {
    const promo = promotions[currentPromoIndex];
    const now   = new Date();
    const diff  = promo.endDate - now;

    document.getElementById("promo-name").textContent = promo.name;
    document.getElementById("promo-desc").textContent = promo.description;

    if (diff <= 0) {
      // Promo expired – show next one
      document.getElementById("countdown-days").textContent    = "00";
      document.getElementById("countdown-hours").textContent   = "00";
      document.getElementById("countdown-minutes").textContent = "00";
      document.getElementById("countdown-seconds").textContent = "00";
      document.getElementById("promo-status").textContent = "This offer has ended.";
      return;
    }

    // Calculate time parts
    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Pad with leading zero using a helper
    function pad(n) { return n < 10 ? "0" + n : String(n); }

    document.getElementById("countdown-days").textContent    = pad(days);
    document.getElementById("countdown-hours").textContent   = pad(hours);
    document.getElementById("countdown-minutes").textContent = pad(minutes);
    document.getElementById("countdown-seconds").textContent = pad(seconds);
    document.getElementById("promo-status").textContent = "Offer ends soon — don't miss out!";
  }

  function startCountdown() {
    if (countdownInterval) clearInterval(countdownInterval);
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  // Promo navigation buttons
  const promoDots = document.querySelectorAll(".promo-dot");

  function setPromo(index) {
    currentPromoIndex = index;
    promoDots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
    startCountdown();
  }

  promoDots.forEach(function (dot, i) {
    dot.addEventListener("click", function () { setPromo(i); });
  });

  const promoPrev = document.getElementById("promo-prev");
  const promoNext = document.getElementById("promo-next");

  if (promoPrev) {
    promoPrev.addEventListener("click", function () {
      const next = (currentPromoIndex - 1 + promotions.length) % promotions.length;
      setPromo(next);
    });
  }
  if (promoNext) {
    promoNext.addEventListener("click", function () {
      const next = (currentPromoIndex + 1) % promotions.length;
      setPromo(next);
    });
  }

  // Initialize countdown on page load
  if (document.getElementById("countdown-days")) {
    setPromo(0);
  }


  /* ── FEATURE 3: Animated Goal Progress Tracker ───────────
     Uses: arrays, for loop, DOM manipulation, CSS animation
  ────────────────────────────────────────────────────────── */

  const goals = [
    { label: "Monthly Visits",       current: 18, target: 20, unit: "visits",  color: "#22c55e" },
    { label: "Calories Burned",      current: 9400, target: 12000, unit: "kcal", color: "#16a34a" },
    { label: "Personal Records Set", current: 3, target: 5, unit: "PRs",      color: "#15803d" },
    { label: "Active Days This Week",current: 4, target: 6, unit: "days",     color: "#4ade80" }
  ];

  function renderGoals() {
    const container = document.getElementById("goals-container");
    if (!container) return;
    container.innerHTML = "";

    for (let i = 0; i < goals.length; i++) {
      const g = goals[i];
      const pct = Math.min(Math.round((g.current / g.target) * 100), 100);

      const div = document.createElement("div");
      div.className = "goal-item";
      div.innerHTML =
        '<div class="goal-header">' +
          '<span class="goal-label">' + g.label + '</span>' +
          '<span class="goal-value">' + g.current.toLocaleString() + ' / ' + g.target.toLocaleString() + ' ' + g.unit + '</span>' +
        '</div>' +
        '<div class="goal-track">' +
          '<div class="goal-bar" id="goal-bar-' + i + '" style="width:0%; background:' + g.color + '"></div>' +
        '</div>' +
        '<div class="goal-pct">' + pct + '% complete</div>';
      container.appendChild(div);
    }

    // Animate bars after a short delay (triggers CSS transition)
    setTimeout(function () {
      for (let i = 0; i < goals.length; i++) {
        const pct = Math.min(Math.round((goals[i].current / goals[i].target) * 100), 100);
        const bar = document.getElementById("goal-bar-" + i);
        if (bar) bar.style.width = pct + "%";
      }
    }, 150);
  }

  renderGoals();

  // Update a goal interactively
  const updateBtn = document.getElementById("update-goal-btn");
  if (updateBtn) {
    updateBtn.addEventListener("click", function () {
      const sel = document.getElementById("goal-select");
      const val = parseInt(document.getElementById("goal-value-input").value, 10);
      const idx = parseInt(sel.value, 10);

      if (isNaN(val) || val < 0) {
        document.getElementById("goal-update-error").textContent = "Please enter a valid positive number.";
        return;
      }
      document.getElementById("goal-update-error").textContent = "";

      goals[idx].current = Math.min(val, goals[idx].target);
      renderGoals();

      // Check if goal is reached using if/else
      if (goals[idx].current >= goals[idx].target) {
        showGoalToast("🎉 Goal reached: " + goals[idx].label + "!");
      } else {
        const remaining = goals[idx].target - goals[idx].current;
        showGoalToast("Updated! " + remaining + " " + goals[idx].unit + " left to go.");
      }
    });
  }

  function showGoalToast(message) {
    const toast = document.getElementById("goal-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    setTimeout(function () { toast.classList.remove("visible"); }, 3000);
  }

}  // end creativity page block


/* ============================================================
   ABOUT PAGE: animated stat counter
   ============================================================ */
if (document.getElementById("about-page")) {

  function animateCounter(el, target, duration) {
    let start = 0;
    const increment = target / (duration / 30);
    const timer = setInterval(function () {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(start) + (el.dataset.suffix || "");
    }, 30);
  }

  // Use IntersectionObserver to trigger when stats come into view
  const statNumbers = document.querySelectorAll(".stat-number");
  if (statNumbers.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el      = entry.target;
          const target  = parseInt(el.dataset.target, 10);
          animateCounter(el, target, 1500);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) { observer.observe(el); });
  }

}  // end about page block
// ===== DATA =====
const schedule = {
  Monday: {
    "6:00 AM": { name: "Morning HIIT", time: "6:00 AM", trainer: "John Smith", type: "HIIT", duration: "45 min", difficulty: "Advanced", description: "High-intensity interval training to kickstart your week. Burn calories and build endurance with this fast-paced full-body workout." },
    "9:00 AM": { name: "Yoga Flow", time: "9:00 AM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Beginner", description: "A gentle flowing yoga sequence perfect for beginners. Focus on breath, alignment, and building a strong foundation." },
    "12:00 PM": { name: "Strength Training", time: "12:00 PM", trainer: "Mike Davis", type: "Strength", duration: "50 min", difficulty: "Intermediate", description: "Compound lifts and resistance training to build functional strength and muscle tone." },
    "5:00 PM": { name: "Cardio Blast", time: "5:00 PM", trainer: "Emily Chen", type: "Cardio", duration: "45 min", difficulty: "Intermediate", description: "High-energy cardio session designed to elevate your heart rate and maximize calorie burn." },
    "7:00 PM": null,
    "8:00 PM": null,
  },
  Tuesday: {
    "6:00 AM": { name: "Power Lifting", time: "6:00 AM", trainer: "Mike Davis", type: "Strength", duration: "60 min", difficulty: "Advanced", description: "Heavy compound lifts focusing on squat, bench, and deadlift for serious strength gains." },
    "9:00 AM": null,
    "12:00 PM": { name: "Spinning", time: "12:00 PM", trainer: "Emily Chen", type: "Cardio", duration: "45 min", difficulty: "Intermediate", description: "Indoor cycling class with music-driven intervals. Great for cardiovascular fitness and leg strength." },
    "5:00 PM": { name: "Vinyasa Yoga", time: "5:00 PM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Intermediate", description: "Dynamic yoga linking movement with breath. Build strength, flexibility, and mindfulness." },
    "7:00 PM": { name: "HIIT Circuit", time: "7:00 PM", trainer: "John Smith", type: "HIIT", duration: "45 min", difficulty: "Advanced", description: "Station-based circuit training with short rest periods. Total body conditioning at its finest." },
    "8:00 PM": null,
  },
  Wednesday: {
    "6:00 AM": { name: "Morning Yoga", time: "6:00 AM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Beginner", description: "Start your Wednesday with a calming yoga session. Focus on flexibility and mindful movement." },
    "9:00 AM": { name: "Core Strength", time: "9:00 AM", trainer: "Mike Davis", type: "Strength", duration: "45 min", difficulty: "Intermediate", description: "Targeted core and stability training to build a strong foundation for all athletic movements." },
    "12:00 PM": null,
    "5:00 PM": { name: "Cardio Kickbox", time: "5:00 PM", trainer: "John Smith", type: "Cardio", duration: "50 min", difficulty: "Intermediate", description: "Kickboxing-inspired cardio combining punches, kicks, and athletic drills for a full-body burn." },
    "7:00 PM": { name: "HIIT Max", time: "7:00 PM", trainer: "Emily Chen", type: "HIIT", duration: "45 min", difficulty: "Advanced", description: "Maximum effort intervals pushing your limits. Not for the faint-hearted — bring everything you've got." },
    "8:00 PM": null,
  },
  Thursday: {
    "6:00 AM": { name: "Boot Camp", time: "6:00 AM", trainer: "John Smith", type: "HIIT", duration: "60 min", difficulty: "Advanced", description: "Military-style boot camp combining strength, agility, and cardio. A true total-body challenge." },
    "9:00 AM": null,
    "12:00 PM": { name: "CrossFit", time: "12:00 PM", trainer: "Mike Davis", type: "Strength", duration: "60 min", difficulty: "Advanced", description: "Constantly varied functional movements performed at high intensity. The gold standard of fitness." },
    "5:00 PM": { name: "Pilates", time: "5:00 PM", trainer: "Sarah Johnson", type: "Yoga", duration: "50 min", difficulty: "Beginner", description: "Mat-based Pilates focusing on core control, posture, and precise movement. Great for all levels." },
    "7:00 PM": { name: "Cycling", time: "7:00 PM", trainer: "Emily Chen", type: "Cardio", duration: "45 min", difficulty: "Intermediate", description: "Evening cycling class with a fun playlist and challenging hill climbs to end your Thursday strong." },
    "8:00 PM": null,
  },
  Friday: {
    "6:00 AM": { name: "Morning Cardio", time: "6:00 AM", trainer: "Emily Chen", type: "Cardio", duration: "45 min", difficulty: "Intermediate", description: "Kick off your Friday with steady-state cardio and aerobic drills to energize your day." },
    "9:00 AM": { name: "Yin Yoga", time: "9:00 AM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Beginner", description: "Deep, passive stretching held for extended periods. Perfect for recovery and stress relief." },
    "12:00 PM": { name: "Strength & Conditioning", time: "12:00 PM", trainer: "Mike Davis", type: "Strength", duration: "60 min", difficulty: "Intermediate", description: "Comprehensive strength and conditioning combining weights and athletic drills." },
    "5:00 PM": null,
    "7:00 PM": { name: "HIIT Friday", time: "7:00 PM", trainer: "John Smith", type: "HIIT", duration: "45 min", difficulty: "Advanced", description: "End your week with a bang. High-energy HIIT to celebrate your hard work all week." },
    "8:00 PM": null,
  },
  Saturday: {
    "6:00 AM": null,
    "9:00 AM": { name: "Weekend Warrior", time: "9:00 AM", trainer: "John Smith", type: "HIIT", duration: "60 min", difficulty: "Advanced", description: "The signature Saturday class. Go all out with a 60-minute full-body battle. You earned the weekend." },
    "12:00 PM": { name: "Yoga Basics", time: "12:00 PM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Beginner", description: "New to yoga? This class breaks down foundational poses and breathing techniques." },
    "5:00 PM": { name: "Full Body Blast", time: "5:00 PM", trainer: "Mike Davis", type: "Strength", duration: "50 min", difficulty: "Intermediate", description: "Head-to-toe strength workout hitting every major muscle group. Leave nothing on the table." },
    "7:00 PM": null,
    "8:00 PM": null,
  },
  Sunday: {
    "6:00 AM": null,
    "9:00 AM": { name: "Sunday Stretch", time: "9:00 AM", trainer: "Sarah Johnson", type: "Yoga", duration: "60 min", difficulty: "Beginner", description: "Restore and reset with a full-body stretching session. The perfect way to prepare for the week ahead." },
    "12:00 PM": { name: "Light Cardio", time: "12:00 PM", trainer: "Emily Chen", type: "Cardio", duration: "45 min", difficulty: "Beginner", description: "Low-impact cardio to keep you moving on your rest day without overexerting yourself." },
    "5:00 PM": null,
    "7:00 PM": null,
    "8:00 PM": null,
  },
};

const timeSlots = ["6:00 AM", "9:00 AM", "12:00 PM", "5:00 PM", "7:00 PM", "8:00 PM"];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const badgeClass = {
  Strength: "badge-strength",
  Cardio: "badge-cardio",
  Yoga: "badge-yoga",
  HIIT: "badge-hiit",
};

let activeFilter = "All";

// ===== RENDER TABLE =====
function renderTable() {
  const tbody = document.getElementById("schedule-body");
  tbody.innerHTML = "";

  timeSlots.forEach((time) => {
    const tr = document.createElement("tr");

    const timeTd = document.createElement("td");
    timeTd.className = "time-cell";
    timeTd.textContent = time;
    tr.appendChild(timeTd);

    days.forEach((day) => {
      const td = document.createElement("td");
      const classData = schedule[day][time];

      if (classData && (activeFilter === "All" || classData.type === activeFilter)) {
        const btn = document.createElement("button");
        btn.className = "class-card";
        btn.innerHTML = `
          <div class="class-name">${classData.name}</div>
          <div class="class-info">${classData.time} &bull; ${classData.trainer}</div>
          <span class="class-badge ${badgeClass[classData.type]}">${classData.type}</span>
        `;
        btn.addEventListener("click", () => openModal(classData));
        td.appendChild(btn);
      } else {
        td.innerHTML = `<div class="empty-cell"></div>`;
      }

      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

// ===== MODAL =====
function openModal(classData) {
  document.getElementById("modal-title").textContent = classData.name;
  document.getElementById("modal-trainer-name").textContent = classData.trainer;
  document.getElementById("modal-description").textContent = classData.description;
  document.getElementById("modal-duration").textContent = classData.duration;
  document.getElementById("modal-difficulty").textContent = classData.difficulty;

  const badge = document.getElementById("modal-badge");
  badge.textContent = classData.type;
  badge.className = `class-badge ${badgeClass[classData.type]}`;

  document.getElementById("modal-overlay").style.display = "flex";
}
const trainerImages = {
  "John Smith":    "images/davis.jpg",
  "Sarah Johnson": "images/sarah.jpg",
  "Mike Davis":    "images/mike.jpg",
  "Emily Chen":    "images/emily.jpg",
};

function openModal(classData) {
  document.getElementById("modal-title").textContent = classData.name;
  document.getElementById("modal-trainer-name").textContent = classData.trainer;
  document.getElementById("modal-description").textContent = classData.description;
  document.getElementById("modal-duration").textContent = classData.duration;
  document.getElementById("modal-difficulty").textContent = classData.difficulty;

  const badge = document.getElementById("modal-badge");
  badge.textContent = classData.type;
  badge.className = `class-badge ${badgeClass[classData.type]}`;

  const img = document.getElementById("modal-image");
  img.src = trainerImages[classData.trainer] || "images/FZ.png";
  img.alt = classData.trainer;

  document.getElementById("modal-overlay").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal-overlay").style.display = "none";
}

const modalClose = document.getElementById("modal-close");
const modalOverlay = document.getElementById("modal-overlay");

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

// ===== FILTERS =====
const filterButtons = document.getElementById("filter-buttons");

if (filterButtons) {
  filterButtons.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderTable();
  });
}

// ===== INIT ===== 
renderTable();