import { useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import LoginForm from "./components/LoginForm";
import SwitchButton from "./components/SwitchButton";

const App = () => {
  const [isLogin, setIsLogin] = useState(true)

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    login: "",
    password: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleRegister = (e) => {
    e.preventDefault()

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.login ||
      !formData.password
    ) {
      alert("Заполните все поля!")
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []

    if (users.some((user) => user.login === formData.login)) {
      alert("Такой логин уже существует!")
      return
    }

    users.push(formData)
    localStorage.setItem("users", JSON.stringify(users))

    alert("Регистрация успешна!")
    setFormData({ firstName: "", lastName: "", login: "", password: "" })
    setIsLogin(true)
  };

  const handleLogin = (e) => {
    e.preventDefault()

    if (!formData.login || !formData.password) {
      alert("Введите логин и пароль!")
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []
    const user = users.find(
      (u) => u.login === formData.login && u.password === formData.password,
    )

    if (user) {
      alert(`Добро пожаловать, ${user.firstName} ${user.lastName}!`)
      setFormData({ login: "", password: "" })
    } else {
      alert("Неверный логин или пароль!")
    }
  }

  return (
    <div>
      <h2>
        {isLogin ? "Вход" : "Регистрация"}
      </h2>

      {isLogin ? (
        <LoginForm
          formData={formData}
          handleChange={handleChange}
          onSubmit={handleLogin}
        />
      ) : (
        <RegistrationForm
          formData={formData}
          handleChange={handleChange}
          onSubmit={handleRegister}
        />
      )}

      <SwitchButton isLogin={isLogin} onClick={() => setIsLogin(!isLogin)} />
    </div>
  )
}

export default App;
