const SwitchButton = ({ isLogin, onClick }) => (
  <div>
    <button onClick={onClick}>
      {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
    </button>
  </div>
)

export default SwitchButton
