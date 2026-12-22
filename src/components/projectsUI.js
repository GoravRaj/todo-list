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
            const newProject = ManageProjects.makeProject(projectTitle.value);
            updateProjectLI(newProject);
            addProjectForm.reset();
        }); 


        // Helper Functions
        

        // ----------------------------------------

        const updateProjectLI = function(project) {
            const listItem = helperFunctions.makeNode("li", project.title, project.id);
            const todoCount = helperFunctions.makeNode("span", ` ${Object.keys(project.todos).length} `, "", "");
            const delProjBtn = helperFunctions.makeNode("button", "X", "", "proj-del-bTn");

            delProjBtn.addEventListener("click", () => {
                delProjectLI(project.id);
            });

            listItem.addEventListener("click", (e) => {
                if(e.target.id == project.id) {
                    currentProject = project.id;
                    console.log(project.todos);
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


        return { init, updateProjectLI, delProjectLI }
    }
)();

export const TodoUi = (
    function () {

        
        return {}
    }
)();




/** ProjectUi
 *         // const projectsList = document.getElementById("projects-list");
        // const todosList = document.getElementById("todos-list");
        // const todoHeading = document.getElementById("todo-heading");
        // const addTodoBtn = document.getElementById("add-todo-btn");



        // const getFormInput = function() {
            
        // }

        // const renderTodos = function(project) {
        //     todosList.innerHTML = "";
        //     todoHeading.innerText = project.title;
        //     addTodoBtn.addEventListener("click", () => {

        //         ManageProjects.createTodo(project.id, todoInfo);
        //     });
        //     for (const [id, item] of Object.entries(project.todos)) {
        //         const listItem = document.createElement("li");
        //         listItem.innerHTML = `<input type="checkbox">
        //                 <span>${item.title}</span>
        //                 <span>${item.dueDate}</span>
        //                 <button type="button" id="todo-edit-btn">EDIT</button>
        //                 <button type="button" id="todo-del-btn">X</button>
        //                 <div id="todo-details" class="hidden">
        //                     <p>${item.desc}</p>
        //                     <p>Prority: <span>${item.priority}</span></p>
        //                 </div>`

        //         todosList.appendChild(listItem);

        //     }
        //     // console.log(project.todos);
        // }

        // const updateTodoCount = function(project) {
        //     todoCount = document.querySelector(`#${project.Id} > span`);
        //     todoCount.innerText = " " + Object.keys(project.todos).length + " ";
        // }



        // const renderList = function() {
        //     projectsList.innerHTML = "";
        //     const PROJECTS = ManageProjects.getAllProjects();
        //     for(const [id, project] of Object.entries(PROJECTS)) {
        //         console.log(project.name)
        //         const listItem = document.createElement("li");
        //         const todoCount = document.createElement("span");
        //         const delBtn = document.createElement("button");
        //         delBtn.type = "button";
        //         delBtn.innerText = "X";
        //         delBtn.addEventListener("click", () => {
        //             ManageProjects.delProject(id);
        //             todosList.innerHTML = "";
        //             renderList();
        //         });
        //         todoCount.innerText = " " + Object.keys(project.todos).length + " ";
        //         listItem.id = id;
        //         listItem.innerText = project.name;
        //         listItem.addEventListener("click", (e) => {
        //             if(e.target.id == id) renderTodos(project);
        //         });
        //         listItem.appendChild(todoCount);
        //         listItem.appendChild(delBtn);
        //         projectsList.appendChild(listItem);
        //     }
        // }

 */