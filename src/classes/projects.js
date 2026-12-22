export default class Project {
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.todos = {};
    }

    addTodo(item) {
        this.todos[item.id] = item;
    }

    delTodo(id) {
        delete this.todos[id];
    }

    
    toggleTodo(projectId, todoId) {
        
    }

    editTodo(todoId, info) {

    }
}