import React, { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);

  // Add OR Update todo
  const handleAdd = () => {
    if (todo === "") return;

    if (editIndex === -1) {
      // ADD
      setList([...list, todo]);
    } else {
      // EDIT
      const newList = [...list];
      newList[editIndex] = todo;
      setList(newList);
      setEditIndex(-1);
    }

    setTodo("");
  };

  // Delete todo
  const handleDelete = (index) => {
    const newList = list.filter((item, i) => i !== index);
    setList(newList);
  };

  // Edit todo
  const handleEdit = (index) => {
    setTodo(list[index]);
    setEditIndex(index);
  };

  return (
    <div>
      <h2>Todo App</h2>

      <input
        type="text"
        placeholder="Enter todo"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={handleAdd}>
        {editIndex === -1 ? "Add" : "Update"}
      </button>

      <hr />

      {list.map((item, index) => (
        <div key={index}>
          <span>{item}</span>

          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
