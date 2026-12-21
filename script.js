
 // ==================================
 // 1. DARK MODE AND LIGHT MODE
 // ==================================

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
} else {
    document.body.classList.remove("dark-mode");
}

function updateThemeButton() {
    if (themeButton) {
        themeButton.textContent =
            document.body.classList.contains("dark-mode")
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    }
}

if (themeButton) {
    updateThemeButton();

    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const theme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("portfolio-theme", theme);
        updateThemeButton();
    });
}


// ==================================
// 2. CONTACT FORM - EMAILJS ONLY
// ==================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// EmailJS configuration
const EMAILJS_PUBLIC_KEY = "Ma_UKh_J-mkvottQE";
const EMAILJS_SERVICE_ID = "service_fr2sf33";
const EMAILJS_TEMPLATE_ID = "template_wmlazq5";

// Initialize EmailJS
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.style.color = "red";
            return;
        }

        if (typeof emailjs === "undefined") {
            formStatus.textContent =
                "Email service is unavailable. Please try again later.";
            formStatus.style.color = "red";
            return;
        }

        formStatus.textContent = "Sending message...";
        formStatus.style.color = "blue";

        try {

            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: name,
                    from_email: email,
                    subject: "New Message from Portfolio",
                    message: message
                }
            );

            formStatus.textContent =
                "Message sent successfully! Thank you for contacting me.";

            formStatus.style.color = "green";

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS error:", error);

            formStatus.textContent =
                "Could not send message. Please try again.";

            formStatus.style.color = "red";

        }

    });

}


// ==================================
// 3. PROFILE PHOTO UPLOAD
// ==================================

const photoInput = document.getElementById("photoInput");
const uploadPhotoBtn = document.getElementById("uploadPhotoBtn");
const profilePreview = document.getElementById("profilePreview");
const photoPlaceholder = document.getElementById("photoPlaceholder");

if (photoInput && uploadPhotoBtn && profilePreview && photoPlaceholder) {

    const savedPhoto = localStorage.getItem("profilePhoto");

    if (savedPhoto) {
        profilePreview.src = savedPhoto;
    } else {
        profilePreview.src = "download.jpeg";
    }

    profilePreview.style.display = "block";
    photoPlaceholder.style.display = "none";

    uploadPhotoBtn.addEventListener("click", function () {
        photoInput.click();
    });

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

}


// ==================================
// 4. PORTFOLIO SCROLL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(
    "#about, #skills, #projects, #education, #contact"
);

if ("IntersectionObserver" in window) {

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

}


// ==================================
// 5. BACK TO TOP BUTTON
// ==================================

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }

    });

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==================================
// 6. MOBILE NAVIGATION MENU
// ==================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });

    });

}
