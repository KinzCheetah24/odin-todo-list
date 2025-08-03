import {ProjectList, Project} from "./project.js";
import {Todo} from "./todo-item.js";

export {loadLocalStorage, saveLocalStorage};

function loadLocalStorage() {
    const rawInformation = JSON.parse(localStorage.getItem("Projects"));

    const projects = new ProjectList();
    rawInformation._projectList.forEach(project => {
        const newProject = new Project(project._name);
        project._todos = project._todos.forEach(todo => {
            newProject.addTodo(new Todo(todo._title, todo._description, todo._dueDate, todo._priority, todo._notes, todo._done));
        });
        projects.addProject(newProject);
    });

    return projects;
};

function saveLocalStorage(information) {
    localStorage.setItem("Projects", JSON.stringify(information));
};