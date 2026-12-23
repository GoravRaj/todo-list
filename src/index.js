import { ProjectUI, TodoUi } from "./components/projectsUI.js";
import ManageProjects from "./classes/manageProjects.js";
import "./styles/main.css";





const firstProj = ManageProjects.makeProject("first");
const secondProj = ManageProjects.makeProject("second");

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



ManageProjects.createTodo(firstProj.id, todosItems[0]);
ManageProjects.createTodo(firstProj.id, todosItems[1]);
ManageProjects.createTodo(secondProj.id, todosItems[2]);
ManageProjects.createTodo(secondProj.id, todosItems[3]);

ProjectUI.init();

const thirdProj = ManageProjects.makeProject("third");



ProjectUI.updateProjectLI(thirdProj);






// projectForm.addEventListener("submit", (e) => {
//     e.preventDefault();
//     ManageProjects.makeProject(projectTitle.value);
//     projectTitle.value = "";
//     ProjectsUI.renderList();
// });



// ProjectsUI.renderList();


// console.log(ManageProjects.getAllProjects());