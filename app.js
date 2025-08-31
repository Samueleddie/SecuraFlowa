document.addEventListener("DOMContentLoaded", () => {
  const authSection = document.getElementById("authSection");
  const dashboardSection = document.getElementById("dashboardSection");
  const profileSection = document.getElementById("profileSection");
  const navButtons = document.querySelectorAll(".bottom-nav button");

  // Register flow
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Registration successful! Redirecting to dashboard...");
    switchSection(dashboardSection);
  });

  // Login flow
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Login successful! Redirecting to dashboard...");
    switchSection(dashboardSection);
  });

  // Profile button
  document.getElementById("profileBtn").addEventListener("click", () => {
    switchSection(profileSection);
  });

  // Bottom nav
  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const target = document.getElementById(targetId);
      switchSection(target);
    });
  });

  function switchSection(section) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    section.classList.add("active");
  }
});

// Initialize Chart.js when Bank Analysis tab is opened
let analysisChart;

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  if (sectionId === "bankAnalysisSection") {
    renderAnalysisChart();
  }
}

// Render Spending vs Income Chart
function renderAnalysisChart() {
  const ctx = document.getElementById('analysisChart').getContext('2d');

  if (analysisChart) {
    analysisChart.destroy(); // avoid duplicate chart
  }

  analysisChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ["Income", "Spending"],
      datasets: [{
        label: "Amount (₹)",
        data: [12000, 8500], // Example values
        backgroundColor: [
          "rgba(76, 175, 80, 0.7)",   // green for income
          "rgba(229, 115, 115, 0.7)"  // red for spending
        ],
        borderColor: [
          "#4caf50",
          "#e57373"
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#cce8d1" } },
        title: {
          display: true,
          text: "Bank Analysis (Income vs Spending)",
          color: "#a6e3b3",
          font: { size: 18 }
        }
      },
      scales: {
        x: { ticks: { color: "#cce8d1" }, grid: { color: "#2a2a2a" } },
        y: { ticks: { color: "#cce8d1" }, grid: { color: "#2a2a2a" } }
      }
    }
  });
}

// ============ REGISTER USER ============
function registerUser(name, email, gender, dob, password) {
  if (users[email]) {
    alert("User already registered!");
    return;
  }

  users[email] = {
    name,
    email,
    gender,
    dob,
    password,
    balance: 10000, // Default starting balance ₹
    transactions: []
  };

  localStorage.setItem("users", JSON.stringify(users));

  // ✅ Auto login after register
  currentUser = email;
  localStorage.setItem("currentUser", currentUser);

  // ✅ Redirect straight to dashboard
  document.getElementById("authSection").classList.remove("active");
  document.getElementById("dashboardSection").classList.add("active");

  renderDashboard();
}
