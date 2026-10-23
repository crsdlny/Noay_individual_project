import logo from './logo.svg';
import './App.css';
import Button from './components/Button';
import card from './components/ui/card';

import Form from "./components/Form";
import Counter from "./components/ui/Counter";
import List from "./components/ui/List";
function App() {
  return (
   /* <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>*/

   /* <>
    <h1>
      Hello React
    </h1>
    <Button/>
    </>*/

    <>

  return (
    <div>
      <h1>Hello React</h1>
      <button>Click Me</button>

      <Form />
      <Card name="CRIS N" description="BSIT student" />
      <Counter />
      <List />
    </div>
  );


export default App;

    </>

  );
}

export default App;
