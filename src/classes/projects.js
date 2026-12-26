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

    // getTodoCount() {
        
    //     return completedTodos.length;
    // }
    
    toggleTodo(todoId) {
        this.todos[todoId].isCompleted();
    }

    editTodo(todoId, info) {
        this.todos[todoId].editInfo(info.title, info.dueDate, info.desc, info.priority);
    }
}