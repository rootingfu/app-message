document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  const navLinks = document.querySelectorAll(".nav-link");
  const loginButton = document.getElementById("login-button");

  // Function to switch between screens
  function showScreen(screenId) {
    screens.forEach(screen => {
      screen.classList.remove("active");
    });
    const screenToShow = document.getElementById(screenId);
    if (screenToShow) {
      screenToShow.classList.add("active");
    }
  }

  // Add event listeners to navigation links
  navLinks.forEach(link => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const screenId = link.getAttribute("data-screen");
      if (screenId) {
        showScreen(screenId);
      }
    });
  });

  // Add event listener to the login button
  if (loginButton) {
    loginButton.addEventListener("click", (event) => {
      event.preventDefault();
      showScreen("friends-screen");
    });
  }

  // Initially show the login screen
  showScreen("login-screen");

  // Dark Mode Toggle Functionality
  const darkModeToggle = document.getElementById("dark-mode-toggle");
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", () => {
      if (darkModeToggle.checked) {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
      }
    });
  }
});
