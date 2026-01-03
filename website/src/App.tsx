import { useFetchItems } from "./hooks/useFetchItems";
import reactLogo from "./assets/react.svg";
import "./App.css";

function App() {
  const { items, loading } = useFetchItems();

  return (
    <div className="App">
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React + Express + SQLite</h1>
      <div className="card">
        {loading ? (
          <p>Loading data...</p>
        ) : (
          <div className="list">
            {items.map((item) => (
              <div className="item" key={item.id}>
                {item.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
