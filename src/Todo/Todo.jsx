import React, { useState } from "react";
import { IoMdCheckmarkCircle } from "react-icons/io";

import "./Todo.css";
import { MdDeleteForever } from "react-icons/md";
const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const [todo, setTodo] = useState([]);

  let getVal = (userVal) => {
    console.log(userVal);
    setInputValue(userVal);
  };

  let handleForm = (e) => {
    e.preventDefault();
    if (!inputValue) return;
    if (todo.includes(inputValue)) {
      alert("Task Already Exist");
      setInputValue("");
      return;
    }
    setTodo((prevVal) => [...prevVal, inputValue]);
    setInputValue("");
  };

  // Delete Todo task
  let deleteTask = (userSelectVal) => {
    console.log(todo);
    console.log(userSelectVal);

    let filterTodo = todo.filter((value) => value != userSelectVal);
    console.log(filterTodo);
    setTodo(filterTodo);
  };
  // Delete All
  let clearAll = () => {
    setTodo([]);
  };
  return (
    <>
      <section className="todo-container">
        <header>
          <h1>Todo List</h1>
        </header>
        <section className="form">
          <form onSubmit={handleForm}>
            <div>
              <input
                type="text"
                className="todo-input"
                autoComplete="off"
                value={inputValue}
                onChange={(e) => getVal(e.target.value)}
              />
            </div>
            <div>
              <button type="submit" className="todo-btn">
                Add Task
              </button>
            </div>
          </form>
        </section>
        <section className="TaskList">
          <ul>
            {todo.map((e, i) => {
              return (
                <>
                <li key={i} className="listItem">
                  <div className="flex">
                    <span>{e}</span>
                    <button onClick={() => deleteTask(e)}>
                      <MdDeleteForever />
                    </button>
                  </div>
                </li>
                </>
              );
            })}
          </ul>
        </section>
        <section className="clearAllBtn">
          {
            todo.length > 0 && (

              <button className="clearBtn" onClick={clearAll}>Clear All</button>
            )
          }
        </section>
      </section>
    </>
  );
};

export default Todo;
