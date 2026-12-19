const initState = {
  filters: {
    search: "",
    status: "All",
    priority: [],
  },
  totoList: [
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
  switch (action.type) {
    case "todoList/addTodo":
      return {
        ...state,
        todoList: [
          ...state.todoList,
          { id: 5, name: "Learn Redux1", priority: "Low", completed: false },
        ],
      };
    default:
      return state;
  }
};

export default rootReducer;
