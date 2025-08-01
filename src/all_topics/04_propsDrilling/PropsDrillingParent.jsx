import PropsDrillingChild1 from "./PropsDrillingChild1";
 

const PropsDrillingParent = () => {
    let str = "hello React";

    let arr=[10,20,30];
    lwt obj={id:1,ename:"Raj"};
    return (
        <div>
            <h1> I am Parent</h1>

            <PropsDrillingChild1 str={str} arr={arr} obj={obj}/>
        </div>
    )
}
export default PropsDrillingParent;