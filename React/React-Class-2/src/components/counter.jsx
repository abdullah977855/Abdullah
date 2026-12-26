import { useState } from "react"

const Counter = () => {
    let [count, setCount] = useState(0);
    const increaseCount = () => {
        setCount(++count);
    }
    const decreaseCount = () => {
        if(count > 0){
            setCount(--count)
        }
    }
    return(
        <>
            <div>
                <h1>{count}</h1>
                <button onClick={increaseCount}>Count +</button>
                <button onClick={decreaseCount}>Count -</button>
            </div>
        </>
    )
}

export default Counter