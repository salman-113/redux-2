import reactLogo from './assets/redux.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, setName } from './actions';
import { useState } from 'react';

function App() {

  const count = useSelector((state) => state.counter.count);
  const name = useSelector((state) => state.user.name);
  const dispatch = useDispatch();

  const [inputName, setInputName] = useState("");

  return (
    <>
      <div>
        <a href="https://redux.js.org/" target="_blank">
          <img src={reactLogo} className="logo react" alt="Redux logo" />
        </a>

        <div className="counter-box">
          <h1>Redux-Counter</h1>
          <h1 className="count">{count}</h1>

          <div className="button-group">
            <button onClick={() => dispatch(increment(1))}>Increment +</button>
            <button onClick={() => dispatch(decrement(1))}>Decrement -</button>
          </div>
        </div>

        <div className='counter-box' style={{ marginTop: "30px" }}>
          <h1>User Panel</h1>
          <h2>Current User :{name || "No user set"}</h2>
          <input type="text"
            placeholder='Enter name'
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
          />
          <button onClick={() => dispatch(setName(inputName))}> set Name</button>

        </div>
      </div>
    </>
  )
}

export default App
