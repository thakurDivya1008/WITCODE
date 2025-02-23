
import { useEffect, useState } from 'react'
import Loader from './Loader.jsx'
import Footer from './NavFoot/Footer.jsx'
import Nav from './NavFoot/Nav.jsx'

function App() {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLogo = () => {
      setTimeout(() => {
        setIsLoading(false);
      },5000);
    }
    fetchLogo();
  }, [])

  return isLoading ? (
  <Loader />
) : (
  <div className='bg-black text-white hide-scroll overflow-hidden'>
 <Nav/>
 <div className='p-10'><Footer/></div>
 
      </div>
  )
}

export default App
