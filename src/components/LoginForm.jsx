import FormField from "./FormField";

const LoginForm = ({ formData, handleChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <FormField
      label="Логин"
      type="text"
      name="login"
      value={formData.login}
      onChange={handleChange}
      placeholder="Ваш логин"
    />
    <FormField
      label="Пароль"
      type="password"
      name="password"
      value={formData.password}
      onChange={handleChange}
      placeholder="Введите пароль"
    />
    <button type="submit">Войти</button>
  </form>
);

export default LoginForm
