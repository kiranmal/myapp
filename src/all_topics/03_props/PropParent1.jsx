import PropChild1 from "./PropChild1";
import PropChild2 from "./PropChild2";

const PropParent1=() =>{
    let data = "Hello";

    let obj={
        id:1,
        ename:"Kiran"
    };

    let arr = [10,20,30]

    return (
        <div>
            <h1> I am prop parent 1</h1>

            {/* {PropChild1(data)} */}
          <PropChild1 prop1={data} prop2={obj} prop3={arr}/>

          <PropChild2 propdata = {{data,obj,arr}}/>

        </div>
    );
};
export default PropParent1;