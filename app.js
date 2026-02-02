const REQRES_API_KEY = "reqres_12b890111ce74ff6ab33dff347151beb";



// 1) Get references to HTML elements
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const loginMessage = document.getElementById("loginMessage");
const logoutBtn = document.getElementById("logoutBtn");

const loginSection = document.getElementById("login-section");
const logoutSection = document.getElementById("logout-section");
const usersSection = document.getElementById("users-section");

console.log("Users elements:", { usersSection, loadUsersBtn, usersList });



// 2) Helper function: show message nicely
function showMessage(text, color) {
  loginMessage.textContent = text;
  loginMessage.style.color = color;
}

// 3) Login button click handler
loginBtn.addEventListener("click", async () => {
  // Read user inputs
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // A) Validation: don’t call API if inputs are empty
  if (email === "" || password === "") {
    showMessage("Please enter both email and password.", "red");
    return;
  }

  // B) Show loading state (so user knows it’s doing something)
  showMessage("Logging in...", "black");

  try {
    // C) Call the API
    const response = await fetch("https://reqres.in/api/login", {
      method: "POST", // sending data
      headers: {
  "Content-Type": "application/json",
  "x-api-key": REQRES_API_KEY
},
      body: JSON.stringify({ email, password }), // convert JS object to JSON text
    });

    // D) Convert response body JSON -> JS object
    const data = await response.json();

    // E) Handle API errors (example: wrong password)
    if (!response.ok) {
      showMessage(data.error || "Login failed.", "red");
      return;
    }

    // F) Success: save token in localStorage
    localStorage.setItem("token", data.token);

    showMessage("Login successful ✅ Token saved!", "green");
        showLoggedInUI();


    // OPTIONAL: also print token in console for learning
    console.log("Saved token:", data.token);
 } catch (error) {
  console.error("Login error:", error);
  showMessage(`Network/CORS blocked: ${error.message}`, "red");
}

function showLoggedInUI() {
  loginSection.style.display = "none";
  logoutSection.style.display = "block";
  usersSection.style.display = "block";
}
function showLoggedOutUI() {
  loginSection.style.display = "block";
  logoutSection.style.display = "none";
  usersSection.style.display = "none";
  usersList.innerHTML = ""; // clear old users list
}
loadUsersBtn.addEventListener("click", async () => {
  console.log("✅ Load Users button clicked");
  

  usersList.textContent = "Loading users...";
  showLoggedInUI();


  try {
    const response = await fetch("https://reqres.in/api/users?page=1", {
      method: "GET",
      headers: {
        "x-api-key": REQRES_API_KEY
      }
    });

    const data = await response.json();

    if (!response.ok) {
      usersList.textContent = data.error || "Failed to load users.";
      return;
    }

    // data.data contains the array of users
    const users = data.data;

    // Convert users to HTML cards
    usersList.innerHTML = users
      .map(user => {
        return `
          <div style="border:1px solid #ddd; padding:10px; margin:10px 0; display:flex; gap:10px; align-items:center;">
            <img src="${user.avatar}" alt="${user.first_name}" width="50" height="50" style="border-radius:50%;" />
            <div>
              <div><b>${user.first_name} ${user.last_name}</b></div>
              <div style="color:#555;">${user.email}</div>
            </div>
          </div>
        `;
      })
      .join("");

  } catch (error) {
    console.error("Users fetch error:", error);
    usersList.textContent = "Network error while loading users.";
  }

  logoutBtn.addEventListener("click", () => {
  console.log("✅ Logout clicked");

  // remove token
  localStorage.removeItem("token");

  // show login UI again
  showLoggedOutUI();

  // optional: clear inputs + message
  emailInput.value = "";
  passwordInput.value = "";
  showMessage("", "black");
});

});


});
