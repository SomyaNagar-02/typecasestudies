abstract class Content {
  public readonly title: string;
  public readonly author: string;
  private published: boolean = false;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public publish() {
    this.published = true;
  }

  protected isPublished(): boolean {
    return this.published;
  }

  // Every content type must say what type it is
  abstract getType(): string;
}


//my task

class assignment extends Content {
  private dueDate: Date;

  constructor(title: string, author: string, dueDate: Date) {
    super(title, author);
    this.dueDate = dueDate;
}

 public setDueDate(newDueDate: Date, isInstructor: boolean) {
    if (!this.isPublished() && isInstructor) {
      this.dueDate = newDueDate;
    } else {
      throw new Error("Cannot update due date after publishing or if not an instructor.");
    }
  }


public getDueDate(): Date {
    return this.dueDate;
  }

  getType(): string {
    return "Assignment";
  }
}




