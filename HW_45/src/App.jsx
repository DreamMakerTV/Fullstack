import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./components/Input/Input";
import { Button } from "./components/Button/Button";
import "./App.scss";

const schema = z.object({
  email: z.string().email("Введіть коректний email"),
  password: z
    .string()
    .min(3, "Пароль має містити мінімум 3 символи")
    .max(8, "Пароль має містити максимум 8 символів"),
});

function App() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      email: "test@gmail.com",
      password: "123",
    },
  });

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    alert(
      `Успішно відправлено!\nEmail: ${data.email}\nПароль: ${data.password}`,
    );
  };

  return (
    <main className="main">
      <div className="box">
        <h2 className="title">Реєстрація</h2>

        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="email"
                placeholder="Введіть ваш email"
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                placeholder="Введіть ваш пароль"
                error={errors.password?.message}
              />
            )}
          />

          <Button type="submit">Створити акаунт</Button>
        </form>
      </div>
    </main>
  );
}

export default App;
