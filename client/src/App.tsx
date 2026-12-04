import "./App.css";

const files = [0, 1, 2, 3, 4, 5, 6, 7];
const ranks = [7, 6, 5, 4, 3, 2, 1, 0];

function App() {
  return (
    <div>
      <h1>ChessOnline</h1>
      <div className="collumn">
        {ranks.map((rank)=>(
          <div className="row" key = {rank}>
            {files.map((file)=>(
              <div
              key={file}
              className= {(file+rank)%2===0?"square dark":"square light"}
              ></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;