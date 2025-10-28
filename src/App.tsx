import { useState } from 'react';
import './App.css'
import { Card } from './Card';
import Navbar from './Navbar'


function App() {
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

  function hideCard()  {
      setShowCard({
        title:showCard.value?"show Card":"hide Card",
        value:!showCard.value
      })
  }
  const parentChange = () =>{
    pageContent.navbarItems.push({id:4,title:"adsf",href:"/adf"}) 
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
      <Navbar links={pageContent.navbarItems}/>
      <h1>{pageContent.pageTitle}</h1>
      {showCard.value && <Card>
          <h2>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus natus quasi distinctio excepturi praesentium harum deserunt dolore pariatur est veniam voluptatum, iusto tempore quisquam rerum asperiores, quam laborum ipsa nesciunt?</h2>
      </Card>}
      <button onClick={hideCard}>{showCard.title}</button>
      
      <button onClick={changePageTitle}> Change Title</button>
      <button onClick={parentChange}>parent Changed</button>
    </main>
  )
}

export default App
