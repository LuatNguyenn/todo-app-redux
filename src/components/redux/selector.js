import { createSelector } from "reselect";

export const searchTextSelector = (state) => state.filters.search ?? "";
export const todoListSelector = (state) => state.todoList ?? [];

// selector phu thuoc
export const todoRemainingSelector = createSelector(
  todoListSelector,
  searchTextSelector,
  (todoList, searchText) => {
    const searchTextLower = searchText.toLowerCase();
    if (searchTextLower) {
      return todoList.filter((todo) =>
        todo.name.toLowerCase().includes(searchTextLower),
      );
    }
    return todoList;
  },
);
// export const todoListSelector = (state) => {
//   const searchText = state.filters.search.toLowerCase();
//   if (searchText) {
//     return state.todoList.filter((todo) =>
//       todo.name.toLowerCase().includes(searchText),
//     );
//   }
//   return state.todoList;
// };
