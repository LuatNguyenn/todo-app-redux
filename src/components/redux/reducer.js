import filtersReducer from "../Filters/FiltersSlice";
import todoReducer from "../Todo/TodoSlice";

const rootReducer = (state = {}, action) => {
  return {
    filters: filtersReducer(state.filters, action),
    todoList: todoReducer(state.todoList, action),
  };
};

export default rootReducer;
