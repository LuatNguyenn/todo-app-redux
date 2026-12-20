export const todoListSelector = (state) => {
  const searchText = state.filters.search.toLowerCase();
  if (searchText) {
    return state.todoList.filter((todo) =>
      todo.name.toLowerCase().includes(searchText),
    );
  }
  return state.todoList;
};
export const searchTextSelector = (state) => state.filters.search;
