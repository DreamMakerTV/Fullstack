export const User = (props) => {
  return (
    <li>
      {props.info.name} <button>Change</button>
    </li>
  );
};
