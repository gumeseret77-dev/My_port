

// ==================================
// 1. DARK MODE AND LIGHT MODE
// ==================================

const themeButton = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
} else {
    document.body.classList.remove("dark-mode");
}

// Update button text
function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
}

if (themeButton) {
    updateThemeButton();

    // Change theme when clicked
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        // Save selected theme
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("portfolio-theme", "dark");
        } else {
            localStorage.setItem("portfolio-theme", "light");
        }

        updateThemeButton();
    });
}


// ==================================
// 2. CONTACT FORM - BACKEND CONNECTION
// ==================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || message === "") {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "red";
        return;
    }

    formStatus.textContent = "Sending message...";
    formStatus.style.color = "blue";

    try {

      const response = await fetch("https://portfolio-backend-production-8fd4350f.up.railway.app/api/contact",  {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to send message.");
        }

        formStatus.textContent = result.message;
        formStatus.style.color = "green";

        contactForm.reset();

    } catch (error) {

        formStatus.textContent =
            "Could not send message. Please try again.";

        formStatus.style.color = "red";

        console.error("Contact form error:", error);

    }

});


// ==================================
// 3. PROFILE PHOTO UPLOAD
// ==================================

const photoInput = document.getElementById("photoInput");
const uploadPhotoBtn = document.getElementById("uploadPhotoBtn");
const profilePreview = document.getElementById("profilePreview");
const photoPlaceholder = document.getElementById("photoPlaceholder");

// Load saved photo or default profile photo
const savedPhoto = localStorage.getItem("profilePhoto");

if (savedPhoto) {
    profilePreview.src = savedPhoto;
} else {
    profilePreview.src = "download.jpeg";
}

profilePreview.style.display = "block";
photoPlaceholder.style.display = "none";

// Open file selector
uploadPhotoBtn.addEventListener("click", function () {
    photoInput.click();
});

// Display and save selected photo
photoInput.addEventListener("change", function () {

    const file = photoInput.files[0];

    if (!file || !file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        profilePreview.src = reader.result;
        profilePreview.style.display = "block";
        photoPlaceholder.style.display = "none";

        localStorage.setItem("profilePhoto", reader.result);

    };

    reader.readAsDataURL(file);

});


// ==================================
// 4. PORTFOLIO SCROLL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #education, #contact"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");
    observer.observe(element);

});


// ==================================
// 5. BACK TO TOP BUTTON
// ==================================

const backToTopButton = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

// Return to top when clicked
backToTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==================================
// 6. MOBILE NAVIGATION MENU
// ==================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});
