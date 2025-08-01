import {useContext} from "react";
import { GlobalContext } from "./Context2";

const ChildZ = () => {
    let val = useContext(GlobalContext);
  return (
    <div>ChildZ {val}</div>
  );
};

export default ChildZ;