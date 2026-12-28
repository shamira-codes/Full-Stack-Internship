const heading = document.querySelector("#home h3");
const message = "Aspiring Full Stack Developer";
let i = 0;

function typeText() {
    if (heading && i < message.length) {
        heading.textContent += message.charAt(i);
        i++;
        setTimeout(typeText, 70);
    }
}

if (heading) {
    heading.textContent = "";
    typeText();
}

const projectLink = document.querySelector('#home a[href="#projects"]');

if (projectLink) {
    projectLink.addEventListener("click", function (event) {
        const projects = document.querySelector("#projects");
        if (projects) {
            event.preventDefault();
            projects.scrollIntoView({ behavior: "smooth" });
        }
    });
}
