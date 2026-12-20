import { ManageProjects } from "../classes/manageProjects.js";


export const ProjectsUI = (
    function() {

        const projectsList = document.getElementById("projects-list");
        const todosList = document.getElementById("todos-list");
        const todoHeading = document.getElementById("todo-heading");
        const addTodoBtn = document.getElementById("add-todo-btn");



        const getFormInput = function() {
            
        }

        const renderTodos = function(project) {
            todosList.innerHTML = "";
            todoHeading.innerText = project.title;
            addTodoBtn.addEventListener("click", () => {

                ManageProjects.createTodo(project.id, todoInfo);
            });
            for (const [id, item] of Object.entries(project.todos)) {
                const listItem = document.createElement("li");
                listItem.innerHTML = `<input type="checkbox">
                        <span>${item.title}</span>
                        <span>${item.dueDate}</span>
                        <button type="button" id="todo-edit-btn">EDIT</button>
                        <button type="button" id="todo-del-btn">X</button>
                        <div id="todo-details" class="hidden">
                            <p>${item.desc}</p>
                            <p>Prority: <span>${item.priority}</span></p>
                        </div>`

                todosList.appendChild(listItem);

            }
            // console.log(project.todos);
        }

        const updateTodoCount = function(project) {
            todoCount = document.querySelector(`#${project.Id} > span`);
            todoCount.innerText = " " + Object.keys(project.todos).length + " ";
        }



        const renderList = function() {
            projectsList.innerHTML = "";
            const PROJECTS = ManageProjects.getAllProjects();
            for(const [id, project] of Object.entries(PROJECTS)) {
                console.log(project.name)
                const listItem = document.createElement("li");
                const todoCount = document.createElement("span");
                const delBtn = document.createElement("button");
                delBtn.type = "button";
                delBtn.innerText = "X";
                delBtn.addEventListener("click", () => {
                    ManageProjects.delProject(id);
                    todosList.innerHTML = "";
                    renderList();
                });
                todoCount.innerText = " " + Object.keys(project.todos).length + " ";
                listItem.id = id;
                listItem.innerText = project.name;
                listItem.addEventListener("click", (e) => {
                    if(e.target.id == id) renderTodos(project);
                });
                listItem.appendChild(todoCount);
                listItem.appendChild(delBtn);
                projectsList.appendChild(listItem);
            }
        }


        return {renderList}
    }
)();
