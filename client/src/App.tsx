import "./App.css";

const files = [0, 1, 2, 3, 4, 5, 6, 7];

function App() {
  return (
    <div>
      <h1>ChessOnline</h1>
      <div className="row">
        {files.map((file) => (
          <div
            key={file}
            className={file % 2 === 0 ? "square dark" : "square light"}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default App;