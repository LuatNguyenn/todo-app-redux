const initState = [
  {
    id: 1,
    name: "Learn Yoga",
    priority: "Medium",
    completed: false,
  },
  {
    id: 2,
    name: "Learn Redux",
    priority: "High",
    completed: true,
  },
  {
    id: 3,
    name: "Learn JS",
    priority: "Low",
    completed: false,
  },
];
const todoReducer = (state = initState, action) => {
  switch (action.type) {
    case "todoList/addTodo":
      return [...state, action.payload];

    case "todoList/updateTodo":
      return state.map((todo) =>
        todo.name === action.payload.name
          ? { ...todo, completed: action.payload.completed }
          : todo,
      );
    default:
      return state;
  }
};

export default todoReducer;
