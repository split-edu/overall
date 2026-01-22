import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";

const url = 'http://localhost:8080/api/open/data';

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(null);
  const fetchData = async () => {
      const response = await axios.get(url);
      setData(response.data);
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => fetchData()}>Fetch</button>
        <div>
            {data ? data.results.map(({question}) => (
                <div>
                    <button onCLick={() => console.log(question)}>
                        <p>{question}</p>
                    </button>
                </div>
            )) : null}
        </div>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
