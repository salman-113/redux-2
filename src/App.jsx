import reactLogo from './assets/redux.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './actions';

function App() {

  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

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
      </div>
    </>
  )
}

export default App
