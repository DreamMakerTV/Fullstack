import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import ComponentB from "./ComponentB";

const ComponentA = () => {
  const { value } = useContext(UserContext);

  return (
    <div>
      <h1>{value.name}</h1>
      <ComponentB />
    </div>
  );
};

export default ComponentA;
