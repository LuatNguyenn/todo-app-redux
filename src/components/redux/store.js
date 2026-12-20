import filtersSlice from "../Filters/filtersSlice";
import todoReducer from "../Todo/todoSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    filters: filtersSlice.reducer,
    todoList: todoReducer.reducer,
  },
});

export default store;
// import { createStore, combineReducers } from "redux";
// import rootReducer from "./reducer";
// import { composeWithDevTools } from "redux-devtools-extension";

// const composedEnhancer = composeWithDevTools();

// const store = createStore(rootReducer, composedEnhancer);

// export default store;
