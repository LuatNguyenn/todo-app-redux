const initState = {
  filters: {
    search: "",
    status: "All",
    priority: [],
  },
  todoList: [
    {
      id: 1,
      name: "Learn React",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      name: "Learn Yoga",
      priority: "Medium",
      completed: true,
    },
    {
      id: 3,
      name: "Learn Redux",
      priority: "Low",
      completed: false,
    },
  ],
};
const rootReducer = (state = initState, action) => {
  console.log("rootReducer", state, action);
  switch (action.type) {
    case "todoList/addTodo":
      return {
        ...state,
        todoList: [...state.todoList, action.payload],
      };

    case "filter/searchFilterChange":
      return {
        ...state,
        filters: {
          ...state.filters,
          search: action.payload,
        },
      };
    default:
      return state;
  }
};

export default rootReducer;
