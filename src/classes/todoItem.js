export default class TodoItem {
    constructor(title, dueDate, desc, priority, dateCreated) {
        this.id = crypto.randomUUID();
        this.title = title;
        this._dateCreated = dateCreated;
        this.dueDate = dueDate;
        this.desc = desc;
        this.priority = priority;
        this._compeleted = false;
    }

    editInfo(title, dueDate, desc, priority) {
        this.title = title ? title : this.title;
        this.dueDate = dueDate ? dueDate : this.dueDate;
        this.desc = desc ? desc : this.desc;
        this.priority = priority ? priority : this.priority;
    }

    getStatus() {
        return this._compeleted;
    }

    isCompleted() {
        this._compeleted = !this._compeleted;
        return this._compeleted;
    }


}