"use strict";
class FeedbackBox {
    constructor() {
        this.feedbacks = [];
    }
    addFeedback(feedback) {
        this.feedbacks.push(feedback);
    }
    getAllFeedback() {
        return this.feedbacks;
    }
}
function getFirstItem(items) {
    return items[0];
}
const stringFeedback = new FeedbackBox();
stringFeedback.addFeedback("Good");
stringFeedback.addFeedback("Needs improvement");
console.log(stringFeedback.getAllFeedback());
const it = getFirstItem(stringFeedback.getAllFeedback());
console.log(it);
