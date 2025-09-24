import { useEffect, useState } from "react";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [isAnimation, setAnimation] = useState(false);
  const [EditId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [datePickerId, setDatePickerId] = useState(null);
  const [tempDate, setTempDate] = useState(null); // temp state for calendar

  const editTodo = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEditedText = (id) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: editText } : todo))
    );
    setEditId(null);
    setEditText("");
  };

  const cancelEditing = () => {
    setEditId(null);
    setEditText("");
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimation(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const addTodo = () => {
    if (input.trim()) {
      setTodos([
        ...todos,
        { id: Date.now(), text: input, completed: false, date: null },
      ]);
      setInput("");
    }
  };

  function handlekeyDown(e) {
    if (e.key === "Enter") {
      addTodo();
    }
  }

  return (
    <div className="flex items-center w-full min-h-screen justify-center bg-linear-to-r from-[#324660] to-[#579140] p-2">
      <div
        className={` bg-gray-700 mx-auto shadow-2xl p-12 sm:p-8 md:p-10 w-full max-w-lg rounded-2xl transition-all duration-1000 ease-out ${
          isAnimation
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-64"
        }`}
      >
        <div
          className={`flex justify-center items-center gap-2 duration-900 ease-in ${
            isAnimation
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-60"
          }`}
        >
          <h1 className="text-center text-white text-2xl sm:text-3xl mb-4 ">
            To-Do List
          </h1>
          <img
            src="checklist.png"
            alt="todo checklist"
            className="h-6 w-6 sm:h-12 sm:w-12 mb-4 ml-2"
          />
        </div>

        <div className={`flex mb-6 justify-center items-center transition-all duration-500 ease-out ${
            isAnimation
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-30"
          }`}>
          <p className="font-light font-sans text-center text-gray-200">Manage your tasks without missing any deadline</p>
        </div>

        <div
          className={`flex shadow-md bg-gray-500 rounded-3xl sm:rounded-4xl duration-900 ease-in ${
            isAnimation
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-30"
          }`}
        >
          <img src="add.png" alt="add task" className="h-7 w-7 sm:h-8 sm:w-8 m-3 mt-3" />

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handlekeyDown}
            type="text"
            placeholder="Add a todo"
            className="border-gray-600 border-0 text-gray-100 outline-none p-2 flex-1 w-full sm:p-3"
          />
          <button
            onClick={addTodo}
            className="bg-emerald-700 hover:bg-emerald-900 text-white cursor-pointer font-semibold font-sans whitespace-nowrap sm:p-3 sm:px-8 p-2 px-4 ml-4 rounded-r-3xl"
          >
            Add
          </button>
        </div>

        <ul className="max-h-[400px] overflow-y-auto mt-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center p-2 mt-4  bg-gray-500 font-medium  border-gray-400 rounded-lg shadow-sm"
            >
              <img
                src={todo.completed ? "checkcomplete.png" : "uncheck.png"}
                alt="toggle todo"
                className="mr-3 w-5 h-5 inline-flex items-center cursor-pointer shrink-0 "
                onClick={() =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t
                    )
                  )
                }
              />

              {EditId === todo.id ? (
                <div className="flex w-full items-center flex-wrap gap-2">
                  <input
                    className="py-3 px-2 pr-6 rounded-lg sm:text-base bg-gray-300 outline-none border-gray-600 border-0 shadow mr-2 flex-1 min-w-[120px]"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    autoFocus
                  />
                  <div className="flex flex-wrap justify-end items-center gap-2 min-w-[90px]">
                    <button
                      className="shadow rounded-2xl bg-amber-500 hover:bg-amber-600 cursor-pointer p-2"
                      onClick={() => saveEditedText(todo.id)}
                    >
                      <img src="save.png" alt="save todo" className="w-3 h-3" />
                    </button>
                    <button
                      className="bg-gray-600 hover:bg-gray-700 p-2 rounded-2xl shadow cursor-pointer"
                      onClick={cancelEditing}
                    >
                      <img
                        src="cancel.png"
                        alt="cancel todo"
                        className="w-3 h-3"
                      />
                    </button>
                    <img
                      src="delete.png"
                      alt="deletetodo"
                      onClick={() =>
                        setTodos(todos.filter((t) => t.id !== todo.id))
                      }
                      className="h-6 w-6 cursor-pointer transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-120"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <span
                    className={`flex-1 break-words flex-col flex items-start max-w-[400px] ${
                      todo.completed
                        ? "line-through text-black"
                        : "text-gray-100"
                    }`}
                  >
                    <span>{todo.text}</span>
                    {todo.date && (
                      <span className=" text-xs bg-emerald-700 px-1 mt-1 py-0.5 block rounded ">
                        {format(new Date(todo.date), "dd/MM/yyyy h:mm aa")}
                      </span>
                    )}
                  </span>
                  <button
                    className="ml-4 px-1 py-1 rounded cursor-pointer"
                    onClick={() => editTodo(todo.id, todo.text)}
                  >
                    <img
                      src="edit.png"
                      alt="edit todo"
                      className="h-5 w-5 mb-0 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-120"
                    />
                  </button>
                  <span className="relative">
                    <button
                      className="ml-1.5 mt-1 text-white px-1 py-1 rounded cursor-pointer"
                      onClick={() => setDatePickerId(todo.id)}
                    >
                      <img
                        src="calendar.png"
                        alt="set date"
                        className="h-6.5 w-6.5 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-120"
                      />
                    </button>
                    {datePickerId === todo.id && (
                      <div className="fixed inset-2 z-50 mt-20 justify-end items-start flex p-1">
                        <button
                          className="absolute -top-1 hover:text-blue-500 pr-1 text-[20px] font-bold z-10"
                          onClick={() => setDatePickerId(null)}
                          aria-label="Close calendar"
                        >
                          ×
                        </button>
                        <DatePicker
                          selected={
                            tempDate && datePickerId === todo.id
                              ? tempDate
                              : todo.date
                              ? new Date(todo.date)
                              : null
                          }
                          onChange={(date) => {
                            setTempDate(date);
                            // Only close if both date and time are picked and changed
                            if (date && date instanceof Date && !isNaN(date.getTime())) {
                              const hasTime = date.getHours() !== 0 || date.getMinutes() !== 0;
                              if (hasTime) {
                                setTodos(
                                  todos.map((t) =>
                                    t.id === todo.id ? { ...t, date: date } : t
                                  )
                                );
                                setDatePickerId(null);
                                setTempDate(null);
                              }
                            }
                          }}
                          showTimeSelect
                          timeFormat="HH:mm"
                          timeIntervals={15}
                          dateFormat="dd/MM/yyyy h:mm aa"
                          inline
                          minDate={new Date()}
                        />
                      </div>
                    )}
                  </span>
                  <img
                    src="delete.png"
                    alt="deletetodo"
                    onClick={() =>
                      setTodos(todos.filter((t) => t.id !== todo.id))
                    }
                    className="h-5 w-5 mt-1 cursor-pointer ml-1 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-120"
                  />
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
