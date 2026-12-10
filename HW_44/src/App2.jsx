import { useState } from "react";

function App2() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(null);

  const handleSubmitForm = (event) => {
    event.preventDefault();
    console.log("Form submit", email, password);
  };

  const handleChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  const handleChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleValidatePassword = () => {
    if (password.trim().length === 0) {
      setPasswordError("Поле пусте");
    } else if (password.trim().length < 3) {
      setPasswordError("Мінімум 3 символа");
    } else if (password.trim().length > 8) {
      setPasswordError("Максимальна довжина 8 символів");
    } else {
      setPasswordError(null);
    }
  };

  const isNotValid =
    passwordError || password.length === 0 || email.length === 0;

  return (
    <div>
      <form onSubmit={handleSubmitForm}>
        <div>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={handleChangeEmail}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={handleChangePassword}
            onBlur={handleValidatePassword}
          />
          {passwordError && <p style={{ color: "red" }}>{passwordError}</p>}
        </div>
        <button type="submit" disabled={isNotValid}>
          Create account
        </button>
      </form>
    </div>
  );
}

export default App2;
