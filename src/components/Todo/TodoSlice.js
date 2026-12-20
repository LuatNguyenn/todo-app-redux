import { createSlice } from "@reduxjs/toolkit";
export default createSlice({
  name: "todoList",
  initialState: [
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
  ],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodoStatus: (state, action) => {
      const todo = state.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

//     name: "Learn Yoga",
//     priority: "Medium",
//     completed: false,
//   },
//   {
//     id: 2,
//     name: "Learn Redux",
//     priority: "High",
//     completed: true,
//   },
//   {
//     id: 3,
//     name: "Learn JS",
//     priority: "Low",
//     completed: false,
//   },
// ];
// const todoReducer = (state = initState, action) => {
//   switch (action.type) {
//     case "todoList/addTodo":
//       return [...state, action.payload];

//     case "todoList/toggleTodoStatus":
//       return state.map((todo) => {
//           console.log("🚀 ~ todoReducer ~ todo:", todo)
//           return todo.id === action.id
//             ? { ...todo, completed: !todo.completed }
//             : todo;
//       },
//       );
//     default:
//       return state;
//   }
// };

// export default todoReducer;
