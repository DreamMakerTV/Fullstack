export const Input = () => {
  const handleChange = (event) => {
    console.log(event.target.value);
  };

  const handleFocus = () => {
    console.log("Focus");
  };

  return (
    <input
      type="text"
      placeholder="Enter search value"
      onChange={handleChange}
      onFocus={handleFocus}
    />
  );
};
