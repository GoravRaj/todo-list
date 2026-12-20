import Project from "./projects.js";
import TodoItem from "./todoItem.js";

export const ManageProjects = (
    function() {
        
        const PROJECTS = {};

        const makeProject = function(title) {
            const project = new Project(title);
            PROJECTS[project.id] = project;
            return project.id;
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
            delete PROJECTS[id].todos;
            delete PROJECTS[id];
        }

        const createTodo = function(projectId, todoInfo) {
            const today = new Date().toLocaleDateString(); 
            const todo = new TodoItem(todoInfo.title, todoInfo.dueDate, todoInfo.desc, todoInfo.priority, today);
            PROJECTS[projectId].addTodo(todo);
            return todo.id;
        }

        const rmTodo = function(projectId, todoId) {
            PROJECTS[projectId].delTodo(todoId);
        }


        return { makeProject, getProjectKeys, createTodo, getProject, delProject, rmTodo, getAllProjects }
    }
)();