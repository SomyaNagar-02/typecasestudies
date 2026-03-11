"use strict";
class Content {
    constructor(title, author) {
        this.published = false;
        this.title = title;
        this.author = author;
    }
    publish() {
        this.published = true;
    }
    isPublished() {
        return this.published;
    }
}
//my task
class assignment extends Content {
    constructor(title, author, dueDate) {
        super(title, author);
        this.dueDate = dueDate;
    }
    setDueDate(newDueDate, isInstructor) {
        if (!this.isPublished() && isInstructor) {
            this.dueDate = newDueDate;
        }
        else {
            throw new Error("Cannot update due date after publishing or if not an instructor.");
        }
    }
    getDueDate() {
        return this.dueDate;
    }
    getType() {
        return "Assignment";
    }
}
