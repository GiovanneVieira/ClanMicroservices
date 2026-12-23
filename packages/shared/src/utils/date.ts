export class AppDate {
  private date: Date;

  currentHours = new Date().getHours();

  constructor(value?: number | string | Date) {
    this.date = new Date(
      value
        ? new Date(value).setHours(this.currentHours - 3)
        : new Date().setHours(this.currentHours - 3),
    );
  }
  getDate(): Date {
    return this.date;
  }
}
