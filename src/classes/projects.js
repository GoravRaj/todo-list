export default class Project {
    constructor(name) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.todos = {};
    }

    addTodo(item) {
        this.todos[item.id] = item;
    }

    delTodo(id) {
        delete this.todos[id];
    }
}