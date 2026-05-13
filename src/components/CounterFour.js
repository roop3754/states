import { useState } from "react";

function CounterFour (){
    const [name, setName] = useState("");
    return(
        <section>
            <h2>Welcome to React, {name}</h2>
            <div className="counter">
                <input type="text" placeholder=" Enter your name"  onChange={(event) => setName(event.target.value)}/>
            </div>
        </section>
    );
}

export default CounterFour;