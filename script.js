// Welcome animation alert
function showAlert() {
    alert("🚀 Thank you for visiting my animated portfolio!");
}

// Smooth scroll to contact
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// Contact form animation & confirmation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const confirmation = document.getElementById("confirmation");
    confirmation.innerText = "✅ Message sent successfully!";
    confirmation.style.color = "green";
    confirmation.style.fontWeight = "bold";
    confirmation.style.animation = "fadeUp 0.8s ease";
});

// Reveal animation on scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight / 1.3;

        if (position < screenHeight) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});
// Dark Mode Toggle
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
// Typing Effect
const text = " I'm a Full Stack Web Developer | Learner | Tech Enthusiast";
let index = 0;

function typingEffect() {
    if (index < text.length) {
        document.getElementById("typingText").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 100);
    }
}
typingEffect();