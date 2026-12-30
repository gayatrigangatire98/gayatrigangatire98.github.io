
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("You selected: " + link.textContent);
    });
});

console.log("Portfolio JavaScript loaded successfully!");

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skills-grid, .certificate-card, .timeline, .contact-section"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

// Portfolio OS Terminal
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

if (terminalForm && terminalInput && terminalOutput) {
    terminalForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const command = terminalInput.value.trim().toLowerCase();

        if (command === "") {
            return;
        }

        const result = document.createElement("p");
        result.className = "terminal-result";

        switch (command) {
            case "help":
                result.innerHTML =
                    "<strong>Available commands:</strong><br>" +
                    "about - Learn about me<br>" +
                    "skills - View my technical skills<br>" +
                    "education - View my education<br>" +
                    "certificates - View my certificates<br>" +
                    "contact - Get my contact details<br>" +
                    "clear - Clear the terminal";
                break;

            case "about":
                result.textContent =
                    "I am a B.Tech Computer Engineering graduate interested in Python development and web technologies.";
                break;

            case "skills":
                result.textContent =
                    "Python, JavaScript, Core Java, HTML, CSS, Django, Flask, SQL, MySQL, REST API fundamentals, Git and GitHub.";
                break;

            case "education":
                result.textContent =
                    "B.Tech in Computer Engineering (2026), Diploma (2023), SSC (2020).";
                break;

            case "certificates":
                result.textContent =
                    "Python Foundation - Infosys Springboard; AI with Python - FUEL; Research Paper Publication - IRJET.";
                break;

            case "contact":
                result.innerHTML =
                    'Email: <a href="mailto:gayatrigangatire29@gmail.com">gayatrigangatire29@gmail.com</a><br>' +
                    '<a href="https://www.linkedin.com/in/gayatri-gangatire-542546334/" target="_blank" rel="noopener noreferrer">Visit my LinkedIn</a>';
                break;

            case "clear":
                terminalOutput.innerHTML = "";
                terminalInput.value = "";
                return;

            default:
                result.textContent =
                    'Command not found: "' + command + '". Type "help" to see available commands.';
        }

        const commandLine = document.createElement("p");
        commandLine.className = "terminal-result";
        commandLine.textContent = "guest@portfolio:~$ " + command;

        terminalOutput.appendChild(commandLine);
        terminalOutput.appendChild(result);

        terminalInput.value = "";
        terminalOutput.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
}

/* ===== Scroll Reveal Animation ===== */

document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
    ".section, .skill-card, .certificate-card, .project-card, .timeline-item"
);


    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elements.forEach(function (element) {
        observer.observe(element);
    });

});


