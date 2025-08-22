import './App.css'
import Greeting from './components/Greeting'
import Bio from './components/Bio'
// import Welcome from './components/Welcome/Welcome'  

function App() {
  return <>
  <Greeting city="Karachi"/>
  <Greeting city="Lahore"/>
  <Bio name="ALi" email="ali123@gmail.com" >
    <p> My hobbies are </p>
    <ul>
      <li>Swimming</li>
      <li>Reading</li>
    </ul>
  </Bio>
  
  {/* <Welcome /> */}
  </>
}

export default App
