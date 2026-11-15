class TodoItem {
    constructor(title, desc, duedate, priority) {
        this.id = Date.now().toString();
        this.title = title;
        this.desc = desc;
        this.duedate = duedate;
        this.priority = priority;
        this.notes = {};
        this.checklist = {};
    }

    addNote(note) {
        const id = crypto.randomUUID();
        this.notes[id] = {
            id: id,
            text: note,
        };
    }

    delNote(id) {
        delete this.notes[id];
    }

    addCheckItem(item) {
        const id = crypto.randomUUID();
        this.checklist[id] = {
            id: id,
            text: item,
            completed: false
        };
    }

    delCheckItem(id) {
        delete this.checklist[id];
    }

}


export default TodoItem;