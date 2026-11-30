
// 1. Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");

    menuBtn.textContent = navbar.classList.contains("show")
        ? "✕"
        : "☰";

    menuBtn.setAttribute(
        "aria-expanded",
        navbar.classList.contains("show")
    );
});

// 2. Close Menu After Clicking Navigation Link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// 3. Automatic Copyright Year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 4. Active Navigation Link
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navbar a");

function updateActiveLink() {
    let current = "home";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// 5. Smooth Reveal Animation
const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .contact-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

console.log("Utsav Portfolio Loaded Successfully!");
// Typing Animation

const typingWords = [
    "Aspiring Frontend Developer",
    "BCA Student",
    "Web Development Enthusiast",
    "Creative Learner"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const typing = document.getElementById("typing");
    if (!typing) return;

    const currentWord = typingWords[wordIndex];

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        speed = 300;
    } else {
        charIndex += isDeleting ? -1 : 1;
    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();
// Back to Top Button

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Working Contact Form

const portfolioForm = document.getElementById("contactForm");

if (portfolioForm) {
    portfolioForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const status = document.getElementById("formStatus");
        const sendBtn = document.getElementById("sendBtn");

        sendBtn.innerText = "Sending...";
        sendBtn.disabled = true;

        try {
            const response = await fetch(portfolioForm.action, {
                method: "POST",
                body: new FormData(portfolioForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                status.innerText = "Message sent successfully!";
                status.style.color = "#22c55e";
                portfolioForm.reset();
            } else {
                status.innerText = "Something went wrong. Try again.";
                status.style.color = "#ef4444";
            }

        } catch (error) {
            status.innerText = "Network error. Please try again.";
            status.style.color = "#ef4444";
        } finally {
            sendBtn.innerText = "Send Message ➤";
            sendBtn.disabled = false;
        }
    });
}