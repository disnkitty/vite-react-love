import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  
  const [isViteActive, setIsViteActive] = useState (false)
  const [isReactActive, setIsReactActive] = useState (false)
  const [isLoveActive, setIsLoveActive] = useState (false)

  function toggleIsOpen() {
    setIsOpen((isOpen) => !isOpen);
  }


  return (
    <>
      {isOpen ? (
        <>
          <span onClick={toggleIsOpen} className="cross">
            &times;
          </span>
          <h1>Vite + React {count >= 3 && '= Love'}</h1>
          <div className="logo-container">
            <img
              src="/vite.svg"
              onMouseEnter={()=>(setIsViteActive(true))}
              onMouseLeave={()=>(setIsViteActive(false))}
              className={`logo ${(count >= 1 || isViteActive )&& 'active'}`}
              alt="Vite logo"
            />
            <p>+</p>
            <img
            onMouseEnter={()=>(setIsReactActive(true))}
              onMouseLeave={()=>(setIsReactActive(false))}
              src="/react.svg"
              className={`logo ${(count >= 2 || isReactActive)&& 'active'}`}
              alt="React logo"
            />
            <p>=</p>
            <img
            onMouseEnter={()=>(setIsLoveActive(true))}
              onMouseLeave={()=>(setIsLoveActive(false))}
              src="/love.svg"
              className={`logo ${(count >= 3 || isLoveActive) && 'active'}`}
              alt="Love logo"
            />
          </div>
          <hr />
          <div className="card">
            <p className="count-paragraph">count is {count}</p>
            <div className="increment-buttons">
              <button onClick={() => setCount((prev) => prev + 1)}>+1</button>
              <button onClick={() => setCount((prev) => prev - 1)}>-1</button>
              <button onClick={() => setCount((prev) => 0)}>Reset</button>
            </div>
          </div>
        </>
      ) : (
        <button onClick={toggleIsOpen}>Start</button>
      )}
    </>
  );
}

export default App;
