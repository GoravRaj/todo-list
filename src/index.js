import { ManageProjects } from "./classes/manageProjects.js";
import {ProjectsUI} from "./components/projectsUI.js";
import "./styles/main.css";

const firstProj = ManageProjects.makeProject("first");
const secondProj = ManageProjects.makeProject("second");


const projectForm = document.getElementById("add-project-form");
const projectTitle = document.getElementById("project-title");


const todosItems = [
    {
        title: "One for first",
        dueDate: Date.now(),
        desc: "hahahah",
        priority: "High",
    },
    {
        title: "second for first",
        dueDate: Date.now(),
        desc: "hahahah",
        priority: "low",
    },
    {
        title: "One for Second",
        dueDate: Date.now(),
        desc: "hahahah",
        priority: "High",
    },
    {
        title: "second for Second",
        dueDate: Date.now(),
        desc: "hahahah",
        priority: "low",
    },

];


ManageProjects.createTodo(firstProj, todosItems[0]);
ManageProjects.createTodo(firstProj, todosItems[1]);
ManageProjects.createTodo(secondProj, todosItems[2]);
ManageProjects.createTodo(secondProj, todosItems[3]);






projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    ManageProjects.makeProject(projectTitle.value);
    projectTitle.value = "";
    ProjectsUI.renderList();
});



ProjectsUI.renderList();


console.log(ManageProjects.getAllProjects());