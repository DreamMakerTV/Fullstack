import styles from "./Input.module.scss";

export const Input = ({
  type = "text",
  name,
  placeholder = "Enter your data",
  value,
  onChange,
  onBlur,
  error,
}) => {
  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
