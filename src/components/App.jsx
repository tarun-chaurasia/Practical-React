import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [count, setCount] = useState(0)
    return(
      <div>
        <form>
          <svg display={Home} role='presentation' aria-hidden="true" >
            <use className="Home" display={svg}></use>
          </svg>
          <svg className='contact' role='presentation' aria-hidden="true">
            <use href="./components/contact"></use>
          </svg>
          <svg className='about' role='presentation' aria-hidden="true">
            <use href="./components/about"></use>
          </svg>
        </form>
      </div>
    )
}