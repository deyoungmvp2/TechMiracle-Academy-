// admin.js
function authAdmin() {
  if (sessionStorage.getItem("isAdmin") !== "true") {
    let pwd = prompt("Enter Admin Password:");
    if (pwd === "admin3615") {
      sessionStorage.setItem("isAdmin", "true");
    } else {
      alert("Unauthorized Access");
      window.location.href = "index.html";
    }
  }
}

function loadAdminData() {
  const txns = JSON.parse(localStorage.getItem("transactions")) ||[];
  const users = JSON.parse(localStorage.getItem("users")) ||