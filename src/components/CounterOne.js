function CounterOne() {
    let count = 0;

    const increement = () => {
        // count = count + 1;
        // count +=1;
        count++;
    }

    const decreement = () => {
        count--;
        printCount();
    }

    const printCount = () => {
      console.log(count);
    }
    return (
        <section>
            <h2>Updating variable (count) withut state (Bad Practice)</h2>
            <div className="counter">
                <input type="button" value="minus" onClick={decreement}/>
                <input type="text" value={count} readOnly/>
                <input type="button" value="plus" onClick={increement}/>

            </div>
            </section>
    )
}

export default CounterOne;