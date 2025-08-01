const PropChild1 = (props) => {

    console.log(props);

    // {porp1:"Hello",prop2:{}}
    

    return(
        <div>
            {/* <h1>I am prop child 1</h1> */}
            {/* <h2>{props.prop}</h2> */}
            <h1>PropChild1 {props.prop1}</h1>
            <h1>{props.prop2.ename}</h1>
            <h1>{props.prop3[2]}</h1>
        </div>
    );
};
export default PropChild1;