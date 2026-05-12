const SingInButton = document.getElementById("sign-in-btn")
const LoginForm =document.getElementById("first-container")
const CloseForm = document.getElementById("close-form")

SingInButton.addEventListener("click", function () {
    LoginForm.style.display = "block"
})

CloseForm.addEventListener("click", function () {
    LoginForm.style.display = "none"
})