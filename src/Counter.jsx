import React from "react";
import { useSelector, useDispatch } from "react-redux";

function Counter() {
  const count = useSelector((state) => state.counter.count);
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  function INCREMENT(){
    return { type: "INCREMENT" }
  }

  function DECREMENT(){
    return { type: "DECREMENT" }
  }

  function ADD_TODO(task){
    return { type: "ADD_TODO", payload: task }
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(INCREMENT())}>Increment</button>
      <button onClick={() => dispatch(DECREMENT())}>Decrement</button>

      <h3>Todos:</h3>
      <ul>
        {todos.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>

      <button onClick={() => dispatch(ADD_TODO("Man What's Up....."))}>
        Add Todo
      </button>
    </div>
  );
}

export default Counter;
