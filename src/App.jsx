import React, { useState } from "react";

function App() {
  const [courses, setCourses] = useState([
    "Data Structures",
    "Operating Systems",
    "Computer Networks",
    "DBMS",
    "Web Development"
  ]);

  let dragItem = null;

  const handleDragStart = (index) => {
    // eslint-disable-next-line react-hooks/immutability
    dragItem = index;
  };

  const handleDrop = (index) => {
    const items = [...courses];
    const dragged = items[dragItem];

    items.splice(dragItem, 1);
    items.splice(index, 0, dragged);

    setCourses(items);
  };

  const showOrder = () => {
    alert("Updated Order:\n" + courses.join("\n"));
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Simple Course List</h2>
      <p>Drag and drop to reorder items.</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {courses.map((course, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            style={{
              padding: 12,
              margin: "8px 0",
              background: "#ccc",
              borderRadius: 5,
              cursor: "grab"
            }}
          >
            {course}
          </li>
        ))}
      </ul>

      <button onClick={showOrder} style={{ marginTop: 15 }}>
        Show Updated Order
      </button>
    </div>
  );
}

export default App;
