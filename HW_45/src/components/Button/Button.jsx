import styles from "./Button.module.scss";

export const Button = ({ children, type = "button", ...props }) => {
  return (
    <button type={type} className={styles.button} {...props}>
      {children}
    </button>
  );
};
