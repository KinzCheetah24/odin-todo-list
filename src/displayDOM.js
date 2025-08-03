export {displayDOM};

class displayDOM {
    constructor() {
        this._projects = document.querySelector(".projects");
        this._projectContent = document.querySelector(".project-content");
    }

    showProjectList(projectList) {
        this.clearProjects();

        projectList.projectList.forEach(project => {
            const projectBtn = document.createElement("button");
            projectBtn.textContent = project.name;

            this._projects.appendChild(projectBtn);
        });
    }

    showProject(project) {
        this.clearProjectContent();

        project.todos.forEach(todo => {
            this.showTodo(todo);
        });
    }

    showTodo(todo) {
        const todoDiv = document.createElement("div");
        todoDiv.className = "todo";

        const todoBtnsDiv = document.createElement("div");
        todoBtnsDiv.className = "todoBtns";

        const title = document.createElement("p");
        title.className = "todoTitle";
        title.textContent = todo.title;

        const description = document.createElement("p");
        description.className = "todoDescription";
        description.textContent = "Description: " + todo.description;
        description.classList.add("notShow");

        const dueDate = document.createElement("p");
        dueDate.className = "todoDueDate";
        dueDate.textContent = "Due: " + todo.dueDate;

        const priority = document.createElement("p");
        priority.className = "todoPriority";
        priority.innerHTML = "Priority level: " + todo.priority;

        const notes = document.createElement("p");
        notes.className = "todoNotes";
        notes.textContent = "Notes: " + todo.notes;
        notes.classList.add("notShow");

        const done = document.createElement("input");
        done.className = "todoDone";
        done.type = "checkbox";

        const removeBtn = document.createElement("button");
        removeBtn.className = "removeBtn";
        removeBtn.textContent = "X";

        const expandBtn = document.createElement("button");
        expandBtn.className = "expandBtn";
        expandBtn.textContent = "↓";

        expandBtn.addEventListener("click", () => {
            description.classList.remove("notShow");
            notes.classList.remove("notShow");
            expandBtn.classList.add("notShow");
            contractBtn.classList.remove("notShow");
        });

        const contractBtn = document.createElement("button");
        contractBtn.className = "contractBtn";
        contractBtn.textContent = "↑";
        contractBtn.classList.add("notShow");

        contractBtn.addEventListener("click", () => {
            description.classList.add("notShow");
            notes.classList.add("notShow");
            expandBtn.classList.remove("notShow");
            contractBtn.classList.add("notShow");
        });

        if(todo.done) {
            title.classList.add("lineThrough");
            done.checked = true;
        } else {
            title.classList.remove("lineThrough");
            done.checked = false;
        }
        
        todoBtnsDiv.appendChild(expandBtn);
        todoBtnsDiv.appendChild(contractBtn);
        todoBtnsDiv.appendChild(removeBtn);

        todoDiv.appendChild(title);
        todoDiv.appendChild(description);
        todoDiv.appendChild(dueDate);
        todoDiv.appendChild(priority);
        todoDiv.appendChild(notes);
        todoDiv.appendChild(done);
        todoDiv.appendChild(todoBtnsDiv);

        this._projectContent.appendChild(todoDiv);
    }

    clearProjects() {
        while(this._projects.children.length > 0) {
            this._projects.removeChild(this._projects.children[0]);
        }
    }

    clearProjectContent() {
        while(this._projectContent.children.length > 0) {
            this._projectContent.removeChild(this._projectContent.children[0]);
        }
    }
};