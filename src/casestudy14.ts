class FeedbackBox<T> {
  private feedbacks: T[] = [];

  addFeedback(feedback: T): void {
    this.feedbacks.push(feedback);
  }

  getAllFeedback(): T[] {
    return this.feedbacks;
  }
}


function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}


const stringFeedback = new FeedbackBox<string>();
stringFeedback.addFeedback("Good");
stringFeedback.addFeedback("Needs improvement");

console.log(stringFeedback.getAllFeedback());

const it = getFirstItem(stringFeedback.getAllFeedback());
console.log(it);
