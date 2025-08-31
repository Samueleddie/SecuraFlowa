const LS_USERS = "sf_users";
const SS_CURRENT = "sf_current";

const readUsers = () => JSON.parse(localStorage.getItem(LS_USERS) || "{}");
const writeUsers = (u) => localStorage.setItem(LS_USERS, JSON.stringify(u));
const getCurrent = () => sessionStorage.getItem(SS_CURRENT);

if (!getCurrent()) window.location.href = "index.html";

const user = () => readUsers()[getCurrent()];

function renderDashboard() {
  document.getElementById("balance").textContent = "₹" + user().balance;

  // Pending
  const pl = document.getElementById("pendingList");
  pl.innerHTML = user().pending.length
    ? user().pending.map(p => `<li>${p.from} → ₹${p.amount}</li>`).join("")
    : "<li>No pending</li>";
}

// Bottom nav switching
document.querySelectorAll(".bottom-nav button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
    document.getElementById(btn.dataset.target).classList.remove("hidden");
  });
});

// Profile preview/edit
document.getElementById("profileBtn").addEventListener("click", () => {
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  document.getElementById("profileSection").classList.remove("hidden");

  const u = user();
  profileName.value = u.name;
  profileEmail.value = u.email;
  profileMobile.value = u.mobile;
  profileDob.value = u.dob;
  profileGender.value = u.gender;
  if (u.profilePic) profilePreview.src = u.profilePic;
});

profileForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const users = readUsers();
  const u = users[getCurrent()];
  u.name = profileName.value;
  u.email = profileEmail.value;
  u.mobile = profileMobile.value;
  u.dob = profileDob.value;
  u.gender = profileGender.value;
  writeUsers(users);
  alert("Profile updated!");
});

// Profile picture
profilePic.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    const users = readUsers();
    users[getCurrent()].profilePic = reader.result;
    writeUsers(users);
    profilePreview.src = reader.result;
  };
  reader.readAsDataURL(file);
});

// Send money
sendForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const users = readUsers();
  const sender = users[getCurrent()];
  const recipient = users[sendTo.value];
  const amt = parseInt(sendAmount.value);

  if (!recipient) return alert("Recipient not found");
  if (sender.balance < amt) return alert("Insufficient balance");

  sender.balance -= amt;
  recipient.balance += amt;
  sender.history.push({ type: "Sent", amount: amt });
  recipient.history.push({ type: "Received", amount: amt });

  writeUsers(users);
  renderDashboard();
  alert("Money sent!");
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(SS_CURRENT);
  window.location.href = "index.html";
});

renderDashboard();
