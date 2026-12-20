export default class TodoItem {
    constructor(title, dueDate, desc, priority, dateCreated) {
        this.id = crypto.randomUUID();
        this.title = title;
        this._dateCreated = dateCreated;
        this.dueDate = dueDate;
        this.desc = desc;
        this.priority = priority;
    }
}