 document.addEventListener("DOMContentLoaded", function () {
    // --- 1. Welcome Popup Logic ---
    const popup = document.getElementById("welcome-popup");
    const closeBtn = document.getElementById("close-popup");

    if (popup && closeBtn) {
        if (sessionStorage.getItem("welcomeShown")) {
            popup.style.display = "none";
        }
        closeBtn.addEventListener("click", function () {
            popup.style.display = "none";
            sessionStorage.setItem("welcomeShown", "true");
        });
    }

    // --- 2. Dropdown Logic ---
    const dropdown = document.querySelector(".dropdown");
    const dropdownContent = document.querySelector(".dropdown-content");

    if (dropdown && dropdownContent) {
        dropdown.addEventListener("mouseenter", () => dropdownContent.style.display = "block");
        dropdown.addEventListener("mouseleave", () => dropdownContent.style.display = "none");
    }

    // --- 3. Modal Logic ---
    const modal = document.getElementById("project-modal");
    const openModalBtn = document.querySelector(".open-modal");
    const closeModalBtn = document.querySelector(".close-modal");

    if (openModalBtn && modal) {
        openModalBtn.addEventListener("click", () => modal.style.display = "flex");
    }
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener("click", () => modal.style.display = "none");
    }
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    // --- 4. Email.js Contact Form ---
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // Simple validation
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            if (name && email && message.length >= 10) {
                // These IDs come from your Email.js Dashboard
                const serviceID = "YOUR_SERVICE_ID";
                const templateID = "YOUR_TEMPLATE_ID";

                emailjs.send(serviceID, templateID, {
                    from_name: name,
                    reply_to: email,
                    message: message
                })
                .then(() => {
                    alert("Message Sent Successfully!");
                    form.reset();
                }, (err) => {
                    alert("Send failed: " + JSON.stringify(err));
                });
            } else {
                alert("Please fill out the form correctly.");
            }
        });
    }
}); // Fixed the closing brace issue here

document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("project-modal");
    const modalTitle = modal.querySelector("h3");
    const modalDescription = modal.querySelector("p");
    const closeModalBtn = document.querySelector(".close-modal");

    // Project Data Object
    const projectDetails = {
        security: {
            title: "Security Testing Details",
            desc: "Performed manual and automated security scans. Focused on identifying OWASP Top 10 vulnerabilities and recommending patch management strategies."
        },
        portfolio: {
            title: "Student Portfolio Development",
            desc: "Designed and developed this multi-page site to showcase technical growth. Features include custom CSS 'Stealth' UI, DOM manipulation for modals, and integration with the Email.js API for secure communication."
        },
        
        wattpad: {
            title: "Literary Work",
            desc: "Managed the end-to-end publication process, including editing, cover design, and audience analytics on Wattpad."
        },
        va: {
            title: "VA Certification",
            desc: "Mastered tools for digital organization, client management, and virtual workflow optimization."
        },
        foundations: {
            title: "Professional Foundations",
            desc: "Focused on building 'soft skills' like patience and team work, alongside corporate decision-making logic."
        }
    };

    // Open Modal Logic
    document.querySelectorAll(".open-modal").forEach(button => {
        button.addEventListener("click", function() {
            const id = this.getAttribute("data-project");
            modalTitle.innerText = projectDetails[id].title;
            modalDescription.innerText = projectDetails[id].desc;
            modal.style.display = "flex";
        });
    });

    // Close Modal Logic
    closeModalBtn.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
});