import { useEffect, useRef } from "react"

export default function PrevVal({value}) {
    const prev = useRef(0);

    useEffect(()=>{
        prev.current = value
    },[value]);

  return (
    <div>PrevVal: {prev.current} , Current : {value}</div>
  )
}
