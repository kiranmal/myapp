import PropsDrillingChild2 from "./PropsDrillingChild2";

const PropsDrillingChild1 = (props) => {
    console.log(props);
    
    return (
        <div>
            <h1> I am Child1</h1>

            <PropsDrillingChild2 str={props.arr[1]}/>
        </div>
    )
}
export default PropsDrillingChild1;