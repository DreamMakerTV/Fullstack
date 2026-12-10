import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  email: z.email("Введіть коректний email"),
  password: z
    .string()
    .min(3, "Мінімум 3 символи")
    .max(8, "Максимум 8 символів"),
});

function App() {
  const {
    register,
    formState: { disabled, errors },
    handleSubmit,
  } = useForm({
    defaultValues: {
      email: "placeholder@gmail.com",
      password: "123",
    },
    resolver: zodResolver(formSchema),
  });

  console.log("errors", errors);

  const handleSubmitForm = (data) => {
    console.log("Submit", data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(handleSubmitForm)}>
        <div>
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>
        <div>
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </div>
        <button type="submit" disabled={disabled}>
          Create account
        </button>
      </form>
    </div>
  );
}

export default App;
