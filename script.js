const button = document.querySelector("#toggle-learning");
const details = document.querySelector("#learning-details");
const nameInput = document.querySelector("#visitor-name");
const greetButton = document.querySelector("#greet-button");
const greeting = document.querySelector("#greeting");
const clearGreeting = document.querySelector("#clear-greeting")
const technologyList = document.querySelector("#technology-list")
const showAllButton = document.querySelector("#show-all")
const showFrontendButton = document.querySelector("#show-frontend")
const showBackendButton = document.querySelector("#show-backend")

const technologies = [
    { name: "HTML", category: "Frontend"}, 
    { name: "Python", category: "Backend"}, 
    { name: "JavaScript", category: "Frontend"}, 
    { name: "Flask", category: "Backend"}, 
    { name: "CSS", category: "Frontend"}, 
    { name: "Django", category: "Backend"}, 
    
]

function renderTechnologies(items) {
    technologyList.replaceChildren();

    for (const technology of items) {
        const listItem = document.createElement("li")
        listItem.textContent = `${technology.name}, ${technology.category}`;
        technologyList.append(listItem)
    }

}

renderTechnologies(technologies);


showAllButton.addEventListener("click", () => {
    renderTechnologies(technologies);
});

showFrontendButton.addEventListener("click", () => {
    const frontendTechnologies = technologies.filter(
        technology => technology.category === "Frontend"
    );
    renderTechnologies(frontendTechnologies);
});

showBackendButton.addEventListener("click", () => {
    const backendTechnologies = technologies.filter(
        technology => technology.category === "Backend"
    );
    renderTechnologies(backendTechnologies);
});

function createGreeting(name) {
    if (name === "") {
        return "Please enter a name"
    }

    return `Hello ${name}!`
}


button.addEventListener("click", () => {
    const willShowDetails = details.hidden;
    details.hidden = !willShowDetails;
    button.textContent = willShowDetails ? "Hide details" : "Show details";
});

greetButton.addEventListener("click", () => {
    const visitorName = nameInput.value.trim();
    greeting.textContent = createGreeting(visitorName);
});

clearGreeting.addEventListener("click", () => {
        greeting.textContent = "";
        nameInput.value = "";

});

