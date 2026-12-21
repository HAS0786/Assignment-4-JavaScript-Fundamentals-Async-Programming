import { ExpenseManagement } from "./Expense_Management.js";
import readline from "node:readline";

const expense = new ExpenseManagement();

const take_input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Menu function
function showMenu() {
  take_input.question(
    `
========== EXPENSE MANAGEMENT SYSTEM ==========

1. Add Expense
2. View All Expenses
3. Search Expense
4. Update Expense
5. Delete Expense
6. Total Expenses
7. Maximum Expense
8. Search by Name
9. Sort Expenses
0. Exit

==============================================
Enter your choice: `,
    (answer) => {
      const choice = Number(answer);

      switch (choice) {
        // Add Expense
        case 1:
          take_input.question("Enter the ID: ", (id_ex) => {
            take_input.question("Enter the Name: ", (name_ex) => {
              take_input.question("Enter the Amount: ", (amount_ex) => {
                expense.add_expense(
                  Number(id_ex),
                  name_ex,
                  Number(amount_ex),
                  Date(),
                );
                console.log("Expense Added Successfully!");
                showMenu(); // again Show Menu
              });
            });
          });
          break;

        // Show All Expenses
        case 2:
          let all_expenses = expense.get_all_expenses;
          if (all_expenses !== false) {
            console.log(all_expenses);
          } else {
            console.log("No Expenses Found!");
          }
          showMenu(); // again Show
          break;

        // show Expense by ID
        case 3:
          take_input.question("Enter the ID (e.g: 1): ", (id_find) => {
            let result = expense.get_expense(Number(id_find));
            if (result !== false) {
              console.log({
                id: result.id,
                name: result.name,
                amount: result.get_expense_amount,
                time: result.time,
              });
            } else {
              console.log("Expense not found!");
            }
            showMenu(); // show Again
          });
          break;

        // Update the Expense
        case 4:
          take_input.question("Enter the ID: ", (id_upd) => {
            let fnd = expense.get_expense(Number(id_upd)); // first we find the ID before any thing to check is it in List or not
            if (fnd === false) {
              console.log("There is an Issue with ID!");
              showMenu();
              return;
            } else {
              take_input.question("Enter the Name: ", (name_upd) => {
                take_input.question("Enter the Amount: ", (amount_upd) => {
                  take_input.question(
                    "Are you sure to Update the Expense (Y/N): ",
                    (upd_option) => {
                      if (upd_option.toLowerCase() === "y") {
                        let upd = expense.update_expense(
                          Number(id_upd),
                          name_upd,
                          Number(amount_upd),
                          Date(),
                        );
                        if (upd === true) {
                          console.log("Expense Updated Successfully!");
                        }
                        showMenu();
                      } else {
                        console.log("Update Canceled");
                        showMenu();
                      }
                    },
                  );
                });
              });
            }
          });
          break;
        // deletion
        case 5:
          take_input.question("Enter the ID (e.g: 1): ", (id_del) => {
            let found = expense.get_expense(Number(id_del));
            if (found === false) {
              console.log("There is an Issue with ID!");
              showMenu();
              return;
            } else {
              take_input.question(
                "Are you Sure to Delete (Y/N): ",
                (confirm) => {
                  if (confirm.toLowerCase() == "y") {
                    let del_exp = expense.delete_expense(Number(id_del));
                     if(del_exp ===true){
                        console.log("Expense Deleted Successfully!");
                    }
                    else{
                        console.log("Expense Deleted  Failed!");
                    }
                  } else {
                    console.log("Deletion Cancelled!");
                  }
                  showMenu();
                },
              );
            }
          });
          break;
        // Total Expense
        case 6:
          console.log(`Total Expense: ${expense.get_total_expense()}`);
          showMenu(); // show Again
          break;
        // Max
        case 7:
          console.log(expense.max_expense());
          showMenu(); // show Again
          break;
        // Search by Name
        case 8:
          take_input.question(
            "Enter the Name (e.g: Electricity): ",
            (name_find) => {
              console.log(expense.get_expenses_by_name(name_find));
              showMenu(); // show Again
            },
          );
          break;
        // Sort
        case 9:
          console.log(expense.sort_expense());
          showMenu(); // show Again
          break;

        case 0:
          console.log("Application Closed!");
          take_input.close();
          return; // Stop here; don't show menu again.

        default:
          console.log("Invalid Choice!");
          showMenu();
      }
    },
  );
}

// Start application
showMenu();
