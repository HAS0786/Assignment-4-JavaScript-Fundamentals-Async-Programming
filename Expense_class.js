export class Expense {
  #amount; // private
  constructor(id, name, amount, time) {
    this.id = id;
    this.name = name;
    this.#amount = amount;
    this.time = time;
  }
  get get_expense_amount() {
    return this.#amount;
  }
  set set_expense_amount(amount) {
    if (amount > 0) {
      this.#amount = amount;
      return true;
    } else {
      console.log("Amount must be greater than Zero");
      return false;
    }
  }
}
