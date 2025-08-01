// =====================
// Grabbing Form Elements
// =====================
const form = document.getElementById("form");
const firstName = document.getElementById("firstname");
const lastName = document.getElementById("lastname");
const userName = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

// =====================
// Event Listener on Form Submit
// =====================
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent form from submitting normally
  validateForm(); // Run validation check
});

// =====================
// Message Types
// =====================
const messageType = {
  ERROR: "ERROR",
  SUCCESS: "SUCCESS",
};

// =====================
// Show Error or Success Message
// =====================
const setMessage = (type, element, message = "") => {
  const inputGroup = element.parentElement;
  const errorField = inputGroup.querySelector(".error__field");

  if (type === messageType.ERROR) {
    errorField.innerText = message;
    inputGroup.classList.add("error");
  } else {
    errorField.innerText = "";
    inputGroup.classList.remove("error");
  }
};

// =====================
// Utility Functions
// =====================

// Check if value is numeric
const isNumeric = (num) => {
  return !isNaN(num - parseFloat(num));
};

// Validate email format
const isValidEmail = (val) => {
  return /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(val);
};

// =====================
// Main Form Validation Logic
// =====================
const validateForm = () => {
  // Get trimmed input values
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const userNameValue = userName.value.trim();
  const emailValue = email.value.trim();
  const phoneValue = phone.value.trim();

  // Track if form is valid
  let isFormValid = true;

  // Validate First Name
  if (firstNameValue === "") {
    setMessage(messageType.ERROR, firstName, "First Name is required");
    isFormValid = false;
  } else {
    setMessage(messageType.SUCCESS, firstName);
  }

  // Validate Last Name
  if (lastNameValue === "") {
    setMessage(messageType.ERROR, lastName, "Last Name is required");
    isFormValid = false;
  } else {
    setMessage(messageType.SUCCESS, lastName);
  }

  // Validate User Name
  if (userNameValue === "") {
    setMessage(messageType.ERROR, userName, "User Name is required");
    isFormValid = false;
  } else if (userNameValue.length < 3 || userNameValue.length > 20) {
    setMessage(
      messageType.ERROR,
      userName,
      "User Name should contain 3–20 characters"
    );
    isFormValid = false;
  } else {
    setMessage(messageType.SUCCESS, userName);
  }

  // Validate Email
  if (emailValue === "") {
    setMessage(messageType.ERROR, email, "Email is required");
    isFormValid = false;
  } else if (!isValidEmail(emailValue)) {
    setMessage(messageType.ERROR, email, "Invalid email format");
    isFormValid = false;
  } else {
    setMessage(messageType.SUCCESS, email);
  }

  // Validate Phone Number
  if (phoneValue === "") {
    setMessage(messageType.ERROR, phone, "Phone Number is required");
    isFormValid = false;
  } else if (phoneValue.length !== 10) {
    setMessage(
      messageType.ERROR,
      phone,
      "Phone number should be exactly 10 digits"
    );
    isFormValid = false;
  } else if (!isNumeric(phoneValue)) {
    setMessage(
      messageType.ERROR,
      phone,
      "Phone number must contain only digits"
    );
    isFormValid = false;
  } else {
    setMessage(messageType.SUCCESS, phone);
  }

  // Show success alert if form is valid
  if (isFormValid) {
    alert("Form Submitted Successfully!");
    form.reset(); // Clear all input fields after submission
  }
};
