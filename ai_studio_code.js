// payment.js
// V3 Test API Keys provided by user
const FLW_PUBLIC_KEY = "keyFLWPUBK_TEST-926cf36b7c963658d1b8a1f3025f0f93-X";

function initiatePayment(courseId, courseTitle, amount) {
  const user = getCurrentUser();
  if (!user) {
    alert("Please login to enroll in courses!");
    window.location.href = "login.html";
    return;
  }

  // If free, just add it directly
  if (amount === 0) {
    grantAccess(user, courseId, courseTitle, 0, "FREE_ACCESS");
    alert("Success! You are now enrolled in " + courseTitle);
    window.location.href = "dashboard-student.html";
    return;
  }

  // Flutterwave Checkout
  FlutterwaveCheckout({
    public_key: FLW_PUBLIC_KEY,
    tx_ref: "TXN-" + Date.now(),
    amount: amount,
    currency: "NGN",
    payment_options: "card, banktransfer, ussd",
    customer: {
      email: user.email,
      name: user.name,
    },
    customizations: {
      title: "TechDeYoungMvp Academy",
      description: "Payment for " + courseTitle,
      logo: "https://cdn-icons-png.flaticon.com/512/3003/3003340.png", // Generic tech logo
    },
    callback: function (response) {
      if (response.status === "successful") {
        grantAccess(user, courseId, courseTitle, amount, response.transaction_id);
        alert("Payment Successful! You now have access to " + courseTitle);
        window.location.href = "dashboard-student.html";
      } else {
        saveTransaction(user, courseTitle, amount, "failed", response.transaction_id);
        alert("Payment Failed.");
      }
    },
    onclose: function () {
      console.log("Payment modal closed");
    }
  });
}

function grantAccess(user, courseId, courseTitle, amount, txRef) {
  // Update User Courses
  let users = JSON.parse(localStorage.getItem("users"));
  let userIndex = users.findIndex(u => u.email === user.email);
  if (!users[userIndex].enrolled) users[userIndex].enrolled = [];
  
  if (!users[userIndex].enrolled.includes(courseId)) {
    users[userIndex].enrolled.push(courseId);
  }
  
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(users[userIndex]));

  // Log Transaction
  if (amount > 0) {
    saveTransaction(user, courseTitle, amount, "success", txRef);
  }
}

function saveTransaction(user, courseTitle, amount, status, txRef) {
  let txns = JSON.parse(localStorage.getItem("transactions")) ||[];
  txns.push({
    studentName: user.name,
    email: user.email,
    course: courseTitle,
    amount: amount,
    date: new Date().toLocaleString(),
    txRef: txRef,
    status: status
  });
  localStorage.setItem("transactions", JSON.stringify(txns));
}