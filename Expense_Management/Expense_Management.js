import { Expense } from "./Expense_class.js";

export class ExpenseManagement {
  constructor() {
    this.expenses = [];
  }

  add_expense(id, name, amount, time) {
    const exp = new Expense(id, name, amount, time);
    this.expenses.push(exp);
  }
  get get_all_expenses() {
    if (this.expenses.length === 0) {
      return false;
    }
    return this.expenses.map(function (x) {
      return {
        id: x.id,
        name: x.name,
        amount: x.get_expense_amount,
        Time: x.time,
      }; // get_expense_amount have access to Expense class #amount
    });
  }

  get_expense(id) {
    if (this.expenses.length === 0) {
      return false;
    }
    const expense_by_id = this.expenses.find((x) => x.id === id);
    if (!expense_by_id) {
      return false;
    }
    return expense_by_id
  }

  update_expense(id, name, amount, time) {
    const expense = this.get_expense(Number(id));
    if (expense != null) {
      expense.name = name;
      expense.set_expense_amount = amount;
      expense.time = time;
      return true;
    }
    return false;
  }

  delete_expense(id) {
    let expense_length = this.expenses.length;
    this.expenses = this.expenses.filter((x) => x.id !== id); // not our Expense Array have not the " ID-object", it filter-out that.

    if (this.expenses.length === expense_length) {
      return false;
    }
    return true;
  }

  get_total_expense() {
    const total = this.expenses.reduce(
      (sum, current) => sum + current.get_expense_amount,
      0,
    );
    return total;
  }

  get_expenses_by_name(name) {
    const filtered_expenses = this.expenses.filter((x) => x.name === name);
    return filtered_expenses.map((x) => ({
      // use "map" as Filter return Array, so we iterate from that
      id: x.id,
      name: x.name,
      amount: x.get_expense_amount,
      Time: x.time,
    }));
  }

  max_expense() {
    const max = this.expenses.reduce((first, second) => {
      if (second.get_expense_amount > first.get_expense_amount) {
        return second;
      } else {
        return first;
      }
    });
    return {
      id: max.id,
      name: max.name,
      amount: max.get_expense_amount,
      time: max.time,
    };
  }
  sort_expense() {
    const sort = this.expenses.sort(
      (a, b) => b.get_expense_amount-a.get_expense_amount,  // descending order (larger Amount is shown 1st)
    );
    return sort.map((x)=>({
      id: x.id,
      name: x.name,
      amount: x.get_expense_amount,
      Time: x.time,
    }))
      
  }
}
