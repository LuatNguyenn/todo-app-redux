import { createSelector } from "@reduxjs/toolkit";

export const searchTextSelector = (state) => state.filters.search ?? "";
export const todoListSelector = (state) => state.todoList ?? [];
export const statusFilterSelector = (state) => state.filters.status ?? "All";
export const priorityFilterSelector = (state) => state.filters.priorities ?? [];

// selector phu thuoc
export const todoRemainingSelector = createSelector(
  todoListSelector,
  searchTextSelector,
  statusFilterSelector,
  priorityFilterSelector,
  (todoList, searchText, status, priorities) => {
    console.log("Status:", status);
    console.log("Priorities:", priorities);
    return todoList.filter((todo) => {
      const matchSearch = todo.name
        .toLowerCase()
        .includes(searchText.toLowerCase());

      const matchStatus =
        status === "All" ||
        (status === "Completed" && todo.completed === true) ||
        (status === "Todo" && todo.completed === false);

      const matchPriority =
        priorities.length === 0 || priorities.includes(todo.priority);

      return matchSearch && matchStatus && matchPriority;
    });
  },
);

// return filteredTodos.filter((todo) => {
//   return status === "Completed"
//     ? todo.completed &&
//         (priorities.length > 0 ? priorities.includes(todo.priority) : true)
//     : !todo.completed &&
//         (priorities.length > 0 ? priorities.includes(todo.priority) : true);
// });
// export const todoListSelector = (state) => {
//   const searchText = state.filters.search.toLowerCase();
//   if (searchText) {
//     return state.todoList.filter((todo) =>
//       todo.name.toLowerCase().includes(searchText),
//     );
//   }
//   return state.todoList;
// };
