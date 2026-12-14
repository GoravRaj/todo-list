class Project {
    constructor(name) {
        this.id = Date.now().toString();
        this.name = name;
        this.todos = {}; 
    }


    addTodo(todo) {
        this.todos[todo.id] = todo;
    }

    delTodo(id) {
        delete this.todos[id];
    }


}

export default Project;