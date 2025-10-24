import { createStore, combineReducers } from "redux";


const CounterReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    default:
      return state;
  }
};


const ToDoReducer = (state = { todos: [] }, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return { todos: [...state.todos, action.payload] };
    default:
      return state;
  }
};

const rootReducer = combineReducers({
  counter: CounterReducer,
  todo: ToDoReducer,
});


const store = createStore(rootReducer);

export default store;
