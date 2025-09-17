import React, { useState, useMemo } from "react";

const App = () => {
  const [items, setItems] = useState(["A", "B", "C", "D"]);

  const generatePairs = (arr) => {
    let pairs = [];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length; j++) {
        pairs.push(arr[i] + arr[j]);
      }
    }
    return pairs;
  };

  const pairs = useMemo(() => generatePairs(items), [items]);

  const addItem = () => {
    const newItems = [...items];
    newItems.push(String.fromCharCode(65 + newItems.length)); // E, F, ...
    setItems(newItems);
  };

  let renderPairs = [];
  for (let i = 0; i < pairs.length; i++) {
    renderPairs.push(<p key={i}>{pairs[i]}</p>);
  }

  return (
    <div>
      <h1>Optimize Nested Loops (O(n^2))</h1>
      <button onClick={addItem}>Add Item</button>
      {renderPairs}
    </div>
  );
};

export default App;
