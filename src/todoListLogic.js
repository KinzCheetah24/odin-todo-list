import {ProjectList, Project} from "./project.js";
import {Todo} from "./todo-item.js";
import {displayDOM} from "./displayDOM.js";
import {loadLocalStorage, saveLocalStorage} from "./localStorageLogic.js";

export {todoListLogic};

class todoListLogic {
    constructor() {
        this._dom = new displayDOM();
        this._projects;
        this._currentProject;

        this._projectDialog = document.querySelector(".projectDialog");
        this._projectForm = document.querySelector(".projectForm");
        this._addProjectBtn = document.querySelector(".addProjectBtn");

        this._todoDialog = document.querySelector(".todoDialog");
        this._todoForm = document.querySelector(".todoForm");
        this._addTodoBtn = document.querySelector(".addTodoBtn");
    }

    init() {
        if(localStorage.getItem("Projects")) {
            this._projects = loadLocalStorage();
        } else {
            this._projects = new ProjectList();
            this._projects.addProject(new Project("Default Project"));
        }

        this._currentProject = this._projects.projectList[0];

        this._dom.showProjectList(this._projects);
        this._dom.showProject(this._currentProject);

        this.addTodoListeners();
        this.checkCurrentProject();

        this.addProject();
        this.addTodo();
    }

    addProject() {
        this._addProjectBtn.addEventListener("click", () => {
            this._projectDialog.showModal();
        });

        this.addProjectForm();
    }

    addProjectForm() {
        this._projectForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("projectName").value;

            this._projects.addProject(new Project(name));
            this._currentProject = this._projects.projectList[this._projects.projectList.length - 1];
            saveLocalStorage(this._projects);

            this._dom.showProjectList(this._projects);
            this._dom.showProject(this._currentProject);

            this.checkCurrentProject();

            this._projectDialog.close();
            this._projectForm.reset();
        });
    }

    addTodo() {
        this._addTodoBtn.addEventListener("click", () => {
            this._todoDialog.showModal();
        });

        this.addTodoForm();
    }

    addTodoForm() {
        this._todoForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const title = document.getElementById("title").value;
            const description = document.getElementById("description").value;
            const dueDate = document.getElementById("dueDate").value;
            const priority = document.getElementById("priorities").value;
            const notes = document.getElementById("notes").value;

            this._currentProject.addTodo(new Todo(title, description, dueDate, priority, notes));
            saveLocalStorage(this._projects);

            this._dom.showProject(this._currentProject);

            this.addTodoListeners();

            this._todoDialog.close();
            this._todoForm.reset();
        });
    }

    checkCurrentProject() {
        const projectsDiv = document.querySelector(".projects");

        for(let i = 0 ; i < projectsDiv.children.length ; i++) {
            projectsDiv.children[i].addEventListener("click", () => {
                this._currentProject = this._projects.projectList.find(project => project.name === projectsDiv.children[i].textContent);
                this._dom.showProject(this._currentProject);

                this.addTodoListeners();
            });
        }
    }

    addTodoListeners() {
        this.addCheckedTodosListeners();
        this.addRemoveTodosListeners();
    }

    addCheckedTodosListeners() {
        const projectContent = document.querySelector(".project-content");

        for(let i = 0 ; i < projectContent.children.length ; i++) {
            const doneBtn = projectContent.children[i].querySelector(".todoDone");
            doneBtn.addEventListener("click", () => {
                const todoTitle = projectContent.children[i].querySelector(".todoTitle");
                const todo = this._currentProject.todos.find(todo => todo.title === todoTitle.textContent);
                
                if(doneBtn.checked === true) {
                    todoTitle.classList.add("lineThrough");
                    todo.done = true;
                } else {
                    todoTitle.classList.remove("lineThrough");
                    todo.done = false;
                }
            });
        }
    }

    addRemoveTodosListeners() {
        const projectContent = document.querySelector(".project-content");

        for(let i = 0 ; i < projectContent.children.length ; i++) {
            const removeBtn = projectContent.children[i].querySelector(".removeBtn");
            removeBtn.addEventListener("click", () => {
                const todoTitle = projectContent.children[i].querySelector(".todoTitle").textContent;
                const todo = this._currentProject.todos.find(todo => todo.title === todoTitle);
                this._currentProject.removeTodo(todo);
                saveLocalStorage(this._projects);

                this._dom.showProject(this._currentProject);
                this.addTodoListeners();
            });
        }
    }
};