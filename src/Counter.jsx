import { useState } from "react"

export default function Counter () {
    const [count , setCount] = useState(3)
    const handleAdd = () => {
        let newcount = count + 1;
        setCount(newcount)
    }
    const counterStyle = {
        border : '2px solid yellow',
    }
    return (
        <div style={counterStyle}>
            <h3>Count : {count} </h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}
// function useState ( initialValue ) {
//     let state = initialValue
//     function setState (newValue) {
//         state = newValue;
//     }
//     return [state, setState]; 
// }