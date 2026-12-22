import Project from "./projects.js";
import TodoItem from "./todoItem.js";

const ManageProjects = (
    function() {

        const PROJECTS = {};

        const makeProject = function(title) {
            const project = new Project(title);
            PROJECTS[project.id] = project;
            return structuredClone(project);
        }

        const getAllProjects = function() {
            return PROJECTS;
        }

        const getProjectKeys = function() {
            return Object.keys(PROJECTS);
        }

        const getProject = function(id) {
            return PROJECTS[id];
        }

        const delProject = function(id) {
            delete PROJECTS[id];
        }

        const createTodo = function(projectId, todoInfo) {
            if (!PROJECTS[projectId]) return;
            const today = Date.now();
            const todo = new TodoItem(todoInfo.title, todoInfo.dueDate, todoInfo.desc, todoInfo.priority, today);
            PROJECTS[projectId].addTodo(todo);
            return todo.id;
        }

        const rmTodo = function(projectId, todoId) {
            if (!PROJECTS[projectId]) return;
            PROJECTS[projectId].delTodo(todoId);
        }

        const toggleTodo = function(projectId, todoId) {
            if (!PROJECTS[projectId]) return;
            PROJECTS[projectId].toggleTodo(todoId);
        }

        const editTodo = function(projectId, todoId, info) {
            if (!PROJECTS[projectId]) return;
            PROJECTS[projectId].editTodo(todoId, info);
        }

        return {
            makeProject, getProjectKeys, getProject, getAllProjects, delProject,
            createTodo, rmTodo, toggleTodo, editTodo
        };
    }
)();


export default ManageProjects;