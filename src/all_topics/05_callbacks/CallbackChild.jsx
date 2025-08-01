const CallbackChild = (props) =>{
    console.log(props);

    const handleBtn = () =>{
        props.getData("hi from Child");
    }
    return (
    <div>
        <h1> Callback Child</h1>

        <button onClick={handleBtn}>send data</button>
        <button onClick={() => props.getData("js")}>send data</button>

    </div>
    );
};
export default CallbackChild;