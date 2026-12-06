class Project {
    #title;
    #description;
    #category;

    constructor(title, description, category) {
        if (typeof title !== "string" || title.trim() === "") {
            throw new Error("Project title cannot be empty.");
        }

        if (typeof description !== "string" || description.trim() === "") {
            throw new Error("Project description cannot be empty.");
        }

        if (!["App", "Web"].includes(category)) {
            throw new Error("Invalid project category.");
        }

        this.#title = title.trim();
        this.#description = description.trim();
        this.#category = category;
    }

    get title() {
        return this.#title;
    }

    get description() {
        return this.#description;
    }

    get category() {
        return this.#category;
    }

    matches(keyword, category) {
        const text = (this.#title + " " + this.#description).toLowerCase();

        const matchesKeyword = text.includes(keyword.toLowerCase());
        const matchesCategory = category === "All" || this.#category === category;

        return matchesKeyword && matchesCategory;
    }
}

class ProjectManager {
    #projects;
    #keyword;
    #category;

    constructor() {
        this.#projects = [];
        this.#keyword = "";
        this.#category = "All";
    }

    addProject(project) {
        if (!(project instanceof Project)) {
            throw new Error("Only Project objects can be added.");
        }

        this.#projects.push(project);
    }

    setKeyword(keyword) {
        if (typeof keyword !== "string") {
            throw new Error("Keyword must be a string.");
        }

        this.#keyword = keyword.trim();
    }

    setCategory(category) {
        if (!["All", "App", "Web"].includes(category)) {
            throw new Error("Invalid filter category.");
        }

        this.#category = category;
    }

    getResults() {
        return this.#projects.filter(project =>
            project.matches(this.#keyword, this.#category)
        );
    }

    reset() {
        this.#keyword = "";
        this.#category = "All";
    }
}

class ProjectRenderer {
    #manager;
    #container;
    #count;
    #search;
    #category;
    #resetButton;

    constructor(manager) {
        this.#manager = manager;
        this.#container = document.getElementById("project-list");
        this.#count = document.getElementById("project-count");
        this.#search = document.getElementById("search");
        this.#category = document.getElementById("category");
        this.#resetButton = document.getElementById("reset");

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        this.#search.addEventListener("input", () => {
            this.#manager.setKeyword(this.#search.value);
            this.render();
        });

        this.#category.addEventListener("change", () => {
            this.#manager.setCategory(this.#category.value);
            this.render();
        });

        this.#resetButton.addEventListener("click", () => {
            this.#manager.reset();
            this.#search.value = "";
            this.#category.value = "All";
            this.render();
        });
    }

    createCard(project) {
        const card = document.createElement("div");
        card.className = "project";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const category = document.createElement("span");
        category.className = "project-category";
        category.textContent = project.category;

        card.append(title, description, category);

        return card;
    }

    render() {
        const projects = this.#manager.getResults();

        this.#container.replaceChildren();
        this.#count.textContent = `${projects.length} project(s) found`;

        if (projects.length === 0) {
            const message = document.createElement("p");
            message.className = "no-results";
            message.textContent = "No projects found.";
            this.#container.appendChild(message);
            return;
        }

        projects.forEach(project => {
            this.#container.appendChild(this.createCard(project));
        });
    }
}

const projectManager = new ProjectManager();

projectManager.addProject(
    new Project(
        "Timetable App",
        "An application for creating and managing class schedules.",
        "App"
    )
);

projectManager.addProject(
    new Project(
        "GEUK Parking Website",
        "A website for parking lot information.",
        "Web"
    )
);

const projectRenderer = new ProjectRenderer(projectManager);