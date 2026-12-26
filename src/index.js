import { ProjectUI, TodoUi } from "./components/projectsUI.js";
import ManageProjects from "./classes/manageProjects.js";
import "./styles/main.css";




const defaultProject = ManageProjects.makeProject("Inbox");

ProjectUI.init();

