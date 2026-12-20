const initState = {
  filters: {
    search: "",
    status: "All",
    priority: [],
  },
};
const filtersReducer = (state = initState, action) => {
  console.log("filtersReducer", state, action);
  switch (action.type) {
    case "filter/searchFilterChange":
      return {
        ...state.filters,
        search: action.payload,
      };
    default:
      return state;
  }
};

export default filtersReducer;
