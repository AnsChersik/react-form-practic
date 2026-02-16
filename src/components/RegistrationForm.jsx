import FormField from "./FormField";

const RegistrationForm = ({ formData, handleChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <FormField
      label="Имя"
      type="text"
      name="firstName"
      value={formData.firstName}
      onChange={handleChange}
      placeholder="Введите имя"
    />
    <FormField
      label="Фамилия"
      type="text"
      name="lastName"
      value={formData.lastName}
      onChange={handleChange}
      placeholder="Введите фамилию"
    />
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
    <button type="submit">Зарегистрироваться</button>
  </form>
)

export default RegistrationForm
