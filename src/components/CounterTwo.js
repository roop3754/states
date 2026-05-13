import {useState} from "react";

function CounterTwo() {
    const [count, setCount] = useState(0);

    const increement = () => {
        setCount(count + 1);
    }
    // const decreement = () => {
    //     setCount(count - 1);
    // }
    const reset = () => {
        setCount(0);
    }
    
    return (
        <section>
            <h2>Function component with use state</h2>
            <div className="counter">
                <input type="button" value="minus" onClick={() => setCount(count - 1)}/>
                <input type="text" value={count} readOnly/>
                <input type="button" value="plus" onClick={increement}/>
                <input type="button" value="reset" onClick={reset}/>


            </div>
        </section>
    )
}

export default CounterTwo;