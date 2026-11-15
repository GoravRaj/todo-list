import TodoItem from "./classes/todoItem.js";


const item = new TodoItem("workout", "do workout in the morning", "6 am", "high");


item.addNote("One");
item.addNote("two");
item.addNote("three");


item.addCheckItem("One");
item.addCheckItem("two");
item.addCheckItem("three");



console.log(item);


item.delNote("two");

item.delCheckItem("185a2eeb-43c8-4acc-bd1c-71a4af99ff71");

console.log(item);