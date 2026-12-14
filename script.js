// ==========================================
// Student Information and Enrollment System
// ==========================================

// Show an error message under a field
function showError(errorId, message) {
  document.getElementById(errorId).textContent = message;
}

// Check all fields. Returns true if everything is filled in.
function validateForm() {
  var isValid = true;

  // Get the values the user typed (trim removes extra spaces)
  var studentId = document.getElementById("studentId").value.trim();
  var fullName = document.getElementById("fullName").value.trim();
  var course = document.getElementById("course").value;
  var yearLevel = document.getElementById("yearLevel").value;
  var subjectName = document.getElementById("subjectName").value.trim();
  var enrollmentStatus = document.getElementById("enrollmentStatus").value;

  // Clear old error messages first
  showError("studentIdError", "");
  showError("fullNameError", "");
  showError("courseError", "");
  showError("yearLevelError", "");
  showError("subjectNameError", "");
  showError("enrollmentStatusError", "");

  // If a field is empty, show an error and mark the form as not valid
  if (studentId === "") {
    showError("studentIdError", "Please enter the Student ID.");
    isValid = false;
  }
  if (fullName === "") {
    showError("fullNameError", "Please enter the full name.");
    isValid = false;
  }
  if (course === "") {
    showError("courseError", "Please select a course.");
    isValid = false;
  }
  if (yearLevel === "") {
    showError("yearLevelError", "Please select a year level.");
    isValid = false;
  }
  if (subjectName === "") {
    showError("subjectNameError", "Please enter the subject name.");
    isValid = false;
  }
  if (enrollmentStatus === "") {
    showError("enrollmentStatusError", "Please select the enrollment status.");
    isValid = false;
  }

  return isValid;
}

// Runs when the Submit button is clicked
function submitForm() {
  // Stop here if something is missing
  if (validateForm() === false) {
    return;
  }

  // Student information: copy the form values into the result
  document.getElementById("showStudentId").textContent = document.getElementById("studentId").value.trim();
  document.getElementById("showFullName").textContent = document.getElementById("fullName").value.trim();
  document.getElementById("showCourse").textContent = document.getElementById("course").value;
  document.getElementById("showYearLevel").textContent = document.getElementById("yearLevel").value;

  // Enrollment information: shown in the SAME result box
  var status = document.getElementById("enrollmentStatus").value;
  document.getElementById("showSubjectName").textContent = document.getElementById("subjectName").value.trim();

  var statusText = document.getElementById("showEnrollmentStatus");
  statusText.textContent = status;

  // Green for Enrolled, orange for Pending
  if (status === "Enrolled") {
    statusText.className = "enrolled";
  } else {
    statusText.className = "pending";
  }

  // Hide the "no record" message and show the result
  document.getElementById("emptyMessage").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
}

// Runs when the Clear button is clicked
function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("fullName").value = "";
  document.getElementById("course").value = "";
  document.getElementById("yearLevel").value = "";
  document.getElementById("subjectName").value = "";
  document.getElementById("enrollmentStatus").value = "";

  // Remove any error messages
  showError("studentIdError", "");
  showError("fullNameError", "");
  showError("courseError", "");
  showError("yearLevelError", "");
  showError("subjectNameError", "");
  showError("enrollmentStatusError", "");

  // Go back to the "no record" view
  document.getElementById("result").classList.add("hidden");
  document.getElementById("emptyMessage").classList.remove("hidden");
}
