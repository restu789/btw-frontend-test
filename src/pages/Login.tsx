import { useNavigate, Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const schema = z.object({
  name: z.string().min(2, "Nama setidaknya dua karakter"),

  email: z.string().email("Email tidak valid"),
});

type LoginForm = z.infer<typeof schema>;

export default function LoginPage() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),

    defaultValues: {
      name: "",
      email: "",
    },
  });

  function handleLogin(values: LoginForm) {
    login(values);

    navigate("/");
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div>
          <h1>Task Management App</h1>
          <p className="login-copy">
            Welcome! Sign in to manage your daily tasks.
          </p>
        </div>

        <form
          className="login-form"
          onSubmit={handleSubmit(handleLogin)}
        >
          <label className="form-field">
            <span>Name</span>
            <input
              {...register("name")}
              placeholder="Your name"
            />

            {errors.name && (
              <small>{errors.name.message}</small>
            )}
          </label>

          <label className="form-field">
            <span>Email</span>
            <input
              {...register("email")}
              placeholder="you@example.com"
            />
            {errors.email && (
              <small>{errors.email.message}</small>
            )}
          </label>

          <button
            type="submit"
            className="primary-button"
          >
            <LogIn size={18} />
            Login
          </button>
        </form>
      </section>
    </main>
  );
}