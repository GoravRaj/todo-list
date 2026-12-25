import ManageProjects from "../classes/manageProjects.js";


const helperFunctions = (
    function() {
        const makeNode = function (elName, txt = "", elId = null, elClass = null) {
            const node = document.createElement(elName);
            node.innerText = txt;
            if (elId) node.id = elId;
            if (elClass) node.className = elClass;
            return node;
        }

        // "2026-12-21" -> readable date in the user's own format
        const formatDate = function (str) {
            if (!str) return "";
            const [y, m, d] = str.split("-");
            return new Date(y, m - 1, d).toLocaleDateString();
        };

        return {makeNode, formatDate};
    }
)();



export const ProjectUI = (
    function () {

        let currentProject = null;

        const projectsList = document.getElementById("projects-list");
        const addProjectForm = document.getElementById("add-project-form");
        const projectTitle = document.getElementById("project-title");


        addProjectForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const title = projectTitle.value.trim();
            if (!title) return;

            const newProject = ManageProjects.makeProject(title);
            if (!currentProject) currentProject = newProject.id;
            updateProjectLI(newProject);
            addProjectForm.reset();
        }); 

        const updateProjectLI = function(project) {
            const listItem = helperFunctions.makeNode("li", project.title, project.id);
            const todoCount = helperFunctions.makeNode("span", ` ${Object.keys(project.todos).length} `, `${project.id}count`, "");
            const delProjBtn = helperFunctions.makeNode("button", "X", "", "proj-del-btn");

            

            delProjBtn.addEventListener("click", () => {
                delProjectLI(project.id);
            });

            listItem.addEventListener("click", (e) => {
                if(e.target.id == project.id) {
                    currentProject = project.id;
                    const todos = ManageProjects.getTodos(currentProject);
                    TodoUi.renderTodos(todos);
                }
            });

            listItem.appendChild(todoCount);
            listItem.appendChild(delProjBtn);

            projectsList.appendChild(listItem);
        }

        const delProjectLI = function(projectId) {
            const item = document.getElementById(projectId);
            if(item && ManageProjects.getProject(projectId)) {
                item.remove();
                ManageProjects.delProject(projectId);
            }
        }


        const init = function() {
            const projects = ManageProjects.getAllProjects();
            for (const [id, project] of Object.entries(projects)) {
                if(!currentProject) currentProject = id;
                updateProjectLI(project);
            }
        
            console.log(currentProject, "Current Project");

            
        }

        const getCurrentProject = function() {
            return currentProject;
        }

        return { init, updateProjectLI, delProjectLI, getCurrentProject }
    }
)();

export const TodoUi = (
    function () {
        const todosList = document.getElementById("todos-list");
        const todoHeading = document.getElementById("todo-heading");
        const addTodoBtn = document.getElementById("add-todo-btn");
        const todoFormContainer = document.getElementById("popup");
        const addTodoForm = document.getElementById("todo-form");

        addTodoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            // Get form data
            const formData = new FormData(addTodoForm);
            const todoInfo = Object.fromEntries(formData.entries());
            const currentProject = ProjectUI.getCurrentProject();
            console.log(todoInfo);
            const id = ManageProjects.createTodo(currentProject, todoInfo);
            todoInfo.id = id;
            makeTodoItem(todoInfo);
            updateTodoCount(currentProject);
            addTodoForm.reset();
            console.log(ManageProjects.getTodos(currentProject));
        }); 

        const updateTodoHeading = function(heading) {
            todoHeading.innerText = heading;
        }
        addTodoBtn.addEventListener("click", () => {
            // Make popup appear: change class from hidden to active
        }); 

        const renderTodos = function(todos) {
            todosList.innerHTML = "";
            for (const [id, todo] of Object.entries(todos)) {
                makeTodoItem(todo);
            }
        }

        const makeTodoItem = function(todo) {
            const todoItem = helperFunctions.makeNode("li", "", todo.id);
            const todoCheck = helperFunctions.makeNode("input");
            todoCheck.type = "checkbox";

            const todoTitle = helperFunctions.makeNode("span", todo.title, "", "todo-title");
            // const dueDate = helperFunctions.formatDate(todo.dueDate);
            const todoDueDate = helperFunctions.makeNode("span", todo.dueDate, "", "todo-due-date");
            const todoEditBtn = helperFunctions.makeNode("button", "EDIT", "","todo-edit-btn");
            const todoDelBtn = helperFunctions.makeNode("button", "X", "", "todo-del-btn");

            todoEditBtn.type = "button";
            todoDelBtn.type = "button";

            todoDelBtn.addEventListener("click", () => {
                removeTodoItem(todo.id);
            });

            const hiddenInfoDIV = helperFunctions.makeNode("div", "", "", "hidden");
            const itemDesc = helperFunctions.makeNode("p", todo.desc, "", "todo-desc");
            const priorityPara = helperFunctions.makeNode("p", "Priority: ", "", "");
            const prioritySpan = helperFunctions.makeNode("span", todo.priority, "", "todo-priority");

            priorityPara.appendChild(prioritySpan);
            hiddenInfoDIV.append(itemDesc, priorityPara);
            todoItem.append(todoCheck, todoTitle, todoDueDate, todoEditBtn, todoDelBtn, hiddenInfoDIV);

            todosList.appendChild(todoItem);
        }

        const updateTodoCount = function(currentProject) {
            const count = document.getElementById(currentProject + "count");
            count.innerText = Object.entries(ManageProjects.getTodos(currentProject)).length;
        }

        const removeTodoItem = function(todoId) {
            if(todoId) {
                const item = document.getElementById(todoId);
                const currentProject = ProjectUI.getCurrentProject();
                item.remove();
                ManageProjects.rmTodo(currentProject, todoId);
                updateTodoCount(currentProject);
            }
            
        }

        return {renderTodos}
    }
)();
