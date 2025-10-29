## Lecture 28-9

1. functional update state
2. derived state
3. use Effect

   - In React 18+, StrictMode intentionally runs all effects twice (mount → unmount → remount) to help you detect side effects that are not pure.

   - useEffect(()=>{
     logic depend on dependency list if empty on    init and if not depend on it
      return ()=>{
      logic run on Destroy component
     }
     },[dependency lis])

4. introduce to memory leak:
  - this maybe happen if we make a reference like to the interval that it will keep it in the memory and as the time go make an memory leak so it should clear it in the detsroy side effect to can avoid this senario

5. useRef Hooks
  - hooks that can make a reference to object to access it across render and can hold the prev value if rerender 

6. useTransition
