import { useEffect } from 'react'

export default function HideableCard() {
    useEffect(()=>{

        return ()=>{
            console.log("Run On Destroy Card")
        }
    },[])
  return (
    <div>Hideable Card</div>
  )
}
