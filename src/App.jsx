import "./App.css";
import { useState, useMemo, memo, useCallback } from "react";

const Child = memo(({ onAdd, data }) => {
  console.log("Child 렌더됨");
  return (
    <>
      <button onClick={onAdd}>자식버튼(+1)</button>
      <p>{data}</p>
    </>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [numbers] = useState(() => Array.from({ length: 2000 }, (_, i) => i));

  const total = useMemo(() => {
    console.log("계산");
    return numbers.reduce((acc, n) => acc + n, 0);
  }, [numbers]);

  const handleAdd = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  return (
    <>
      <button type="button" className="counter" onClick={() => setCount(count + 1)}>
        Count is {count}
      </button>
      <hr />
      <p>합계: {total}</p>
      <hr />
      <Child onAdd={handleAdd} data={total} />
    </>
  );
}

export default App;
