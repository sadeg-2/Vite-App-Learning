import { useEffect, useRef, useState } from 'react';
import './App.css'
import { Card } from './Card';
import Navbar from './Navbar'
import HideableCard from './HideableCard';
import PrevVal from './PrevVal';
import Transition from './ExpensiveList';



function App() {
  const [counter,setCounter] = useState(0);

  const increment = ()=>{
    setCounter(prev => {
        prev = prev+1;// here we can detect the current snap shot and get the value
        return prev ;
    })
  }
  const doubleCounter = counter * 2 // derived state
  
  const [pageContent,setPageContent] = useState({
    navbarItems:[
      {id:1,title:"Home",href:"/"},
      {id:2,title:"About",href:"/about"}
    ],
    pageTitle : "Title"
  });

  const [showCard,setShowCard]=useState({
    title:"hide Card",
    value:true,
  });

  useEffect(()=>{
    console.log("run on init and when show card")
  },[showCard])

  function hideCard()  {
      setShowCard({
        title:showCard.value?"show Card":"hide Card",
        value:!showCard.value
      })
  }

  const changePageTitle = ()=>{
    setPageContent(
      {
            ...pageContent,
          pageTitle:"Updated One"
      }
    ) 
    
  }
  return (
    <main>
      {/* <Navbar links={pageContent.navbarItems}/>
      <h1>{pageContent.pageTitle}</h1>
      { <Card>
          counter : <h2>{counter}</h2>
          double : <h2>{doubleCounter}</h2>

      </Card>}
      {showCard.value && <HideableCard/>}
      <PrevVal value={counter}/>
      <button onClick={hideCard}>{showCard.title}</button>
      
      <button onClick={changePageTitle}> Change Title</button>
      <button onClick={increment}>increment</button> */}

      <Transition/>
    </main>
  )
}

export default App
