const Child = (props) =>{
    const {counter , setCounter} = props;
    return(
        <>
        <button onClick={() => setCounter(counter + 1)}>increment</button>
        <button onClick={() => setCounter(counter - 1)}>decrement</button>
        </>
    )
}

export default Child