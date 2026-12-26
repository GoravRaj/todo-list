import ManageProjects from "../classes/manageProjects.js";


const helperFunctions = (
    function () {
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

        return { makeNode, formatDate };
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

        const updateProjectLI = function (project) {
            const listItem = helperFunctions.makeNode("li", project.title, project.id);
            const todoCount = helperFunctions.makeNode("span", ` ${Object.keys(project.todos).length} `, `${project.id}count`, "");
            const delProjBtn = helperFunctions.makeNode("button", "X", "", "proj-del-btn");



            delProjBtn.addEventListener("click", () => {
                delProjectLI(project.id);
            });

            listItem.addEventListener("click", (e) => {
                if (e.target.id == project.id) {
                    currentProject = project.id;
                    const todos = ManageProjects.getTodos(currentProject); // To get fresh set of todos
                    TodoUi.updateTodoHeading(ManageProjects.getProject(currentProject).title);
                    TodoUi.renderTodos(todos);
                }
            });

            listItem.appendChild(todoCount);
            listItem.appendChild(delProjBtn);

            projectsList.appendChild(listItem);
        }

        const delProjectLI = function (projectId) {
            const item = document.getElementById(projectId);
            if (item && ManageProjects.getProject(projectId)) {
                ManageProjects.delProject(projectId);
                item.remove();
                if (currentProject == projectId) {
                    const remainingProjects = ManageProjects.getProjectKeys();
                    if (remainingProjects.length > 0) {
                        currentProject = remainingProjects[0];
                        const nextProject = ManageProjects.getProject(currentProject);
                        TodoUi.updateTodoHeading(nextProject.title);
                        TodoUi.renderTodos(nextProject.todos);
                    } else {
                        currentProject = null;
                        TodoUi.updateTodoHeading("No Project Selected");
                        TodoUi.renderTodos({});
                    }

                }
            }
        }


        const init = function () {
            const projects = ManageProjects.getAllProjects();
            for (const [id, project] of Object.entries(projects)) {
                if (!currentProject) currentProject = id;
                updateProjectLI(project);
            }

            TodoUi.updateTodoHeading(ManageProjects.getProject(currentProject).title);
        }

        const getCurrentProject = function () {
            return currentProject;
        }

        return { init, updateProjectLI, delProjectLI, getCurrentProject }
    }
)();

export const TodoUi = (
    function () {
        let todoToEdit = null;

        const todosList = document.getElementById("todos-list");
        const todoHeading = document.getElementById("todo-heading");
        const addTodoBtn = document.getElementById("add-todo-btn");
        const todoFormContainer = document.getElementById("popup");
        const addTodoForm = document.getElementById("todo-form");
        const todoFormCancelBtn = document.getElementById("cancel");

        addTodoForm.addEventListener("submit", (e) => {
            e.preventDefault();
            // Get form data
            if (!ProjectUI.getCurrentProject()) return;

            const formData = new FormData(addTodoForm);
            const todoInfo = Object.fromEntries(formData.entries());

            if (todoToEdit) {
                editTodoItem(todoToEdit, todoInfo);
                todoToEdit = null;
            } else {
                addNewTodo(todoInfo);
            }

            addTodoForm.reset();
            todoFormContainer.classList.add("hidden");

        });

        todoFormCancelBtn.addEventListener("click", (e) => {
            todoToEdit = null;
            addTodoForm.reset();
            todoFormContainer.classList.add("hidden");
        });

        const addNewTodo = function (todoInfo) {
            if (!todoInfo.title) todoInfo.title = "New Todo";

            const currentProject = ProjectUI.getCurrentProject();
            const id = ManageProjects.createTodo(currentProject, todoInfo);
            todoInfo.id = id;

            const todoItem = makeTodoItem(todoInfo);
            todosList.appendChild(todoItem);
            updateTodoCount(currentProject);
            // console.log(ManageProjects.getTodos(currentProject));
        }

        const editTodoItem = function (todoToEdit, todoInfo) {
            const currentProject = ProjectUI.getCurrentProject();
            todoInfo = ManageProjects.editTodo(currentProject, todoToEdit, todoInfo);
            document.getElementById(todoToEdit).replaceWith(makeTodoItem(todoInfo));
        }

        const updateTodoHeading = function (heading) {
            todoHeading.innerText = heading;
        }

        addTodoBtn.addEventListener("click", () => {
            // Make popup appear: change class from hidden to active
            todoFormContainer.classList.remove("hidden");
        });

        const renderTodos = function (todos) {
            todosList.innerHTML = "";
            for (const [id, todo] of Object.entries(todos)) {
                const todoItem = makeTodoItem(todo);
                console.log(todoItem, "todoItem");
                todosList.appendChild(todoItem);
            }
        }

        const makeTodoItem = function (todo) {
            const todoItem = helperFunctions.makeNode("li", "", todo.id);
            const todoCheck = helperFunctions.makeNode("input");
            todoCheck.type = "checkbox";

            const todoTitle = helperFunctions.makeNode("span", todo.title, "", "todo-title");
            // const dueDate = helperFunctions.formatDate(todo.dueDate);
            const todoDueDate = helperFunctions.makeNode("span", todo.dueDate, "", "todo-due-date");
            const todoEditBtn = helperFunctions.makeNode("button", "EDIT", "", "todo-edit-btn");
            const todoDelBtn = helperFunctions.makeNode("button", "X", "", "todo-del-btn");

            todoEditBtn.type = "button";
            todoDelBtn.type = "button";

            todoCheck.addEventListener("change", (e) => {
                e.stopPropagation();
                const currentProject = ProjectUI.getCurrentProject();
                ManageProjects.toggleTodo(currentProject, todo.id);
                updateTodoCount(currentProject);
            });

            todoEditBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                todoToEdit = todo.id;
                todoFormContainer.classList.remove("hidden");
            });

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

            todoItem.addEventListener("click", () => {

                hiddenInfoDIV.classList.toggle("hidden");
            });

            // todosList.appendChild(todoItem);
            return todoItem;
        }

        const updateTodoCount = function (currentProject) {
            const countUI = document.getElementById(currentProject + "count");
            countUI.innerText = ManageProjects.getCompletedTodos(currentProject);
            console.log(ManageProjects.getCompletedTodos(currentProject));
        }

        const removeTodoItem = function (todoId) {
            if (todoId) {
                const item = document.getElementById(todoId);
                const currentProject = ProjectUI.getCurrentProject();
                item.remove();
                ManageProjects.rmTodo(currentProject, todoId);
                updateTodoCount(currentProject);
            }

        }

        return { renderTodos, updateTodoHeading }
    }
)();
