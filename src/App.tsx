import { useCallback, useMemo, useState } from 'react'
import './App.css'
import BigList from './BigList'


function App() {
  const [counter,setCounter] = useState(0)
  const [list] = useState(["Apple" , "banana" , "Kewe"]); 

  const mappedList = useMemo(()=> {
    console.log("once get here")
      return list.map(item => {
    if(item.length > 4)
        return item.slice(1,4);
      return item;
      }
    );},[list])
  
    const increment = useCallback(()=>{
        setCounter(counter+1)
    },[counter])
  return (
    <main>
      <p>count : {counter}</p>
      <button onClick={increment
      }>+</button>
      <BigList list={mappedList}/>

    </main>
  )
}

export default App
