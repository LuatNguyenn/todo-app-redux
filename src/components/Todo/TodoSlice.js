const initState = [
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
];
const todoReducer = (state = initState, action) => {
  console.log("todoReducer", state, action);
  switch (action.type) {
    case "todoList/addTodo":
      return [...state, action.payload];
    default:
      return state;
  }
};

export default todoReducer;
