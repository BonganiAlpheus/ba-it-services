
// Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after selecting a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();


/* BA IT Services - Quote Request Form */

const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get customer details
    const name = document.getElementById("customer-name").value;
    const company = document.getElementById("company").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    // Prepare WhatsApp message
    const whatsappMessage =
        `NEW QUOTE REQUEST - BA IT SERVICES AND SECURITY\n\n` +
        `Name: ${name}\n` +
        `Company: ${company || "Not provided"}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email || "Not provided"}\n` +
        `Service: ${service}\n\n` +
        `Requirements:\n${message}`;

    // Replace with your actual WhatsApp number
    const businessNumber = "27728857007";

    const whatsappURL =
        "https://wa.me/" + businessNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});
