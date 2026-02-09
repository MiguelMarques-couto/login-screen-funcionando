const users = JSON.parse(localStorage.getItem("users")) || [];


const loginBtn= document.getElementById("login");
const register = document.getElementById("register");

function entrar(){
    const login = loginInput.value;
  const senha = senhaInput.value;
    const existe = users.find(
        u => u.login === login && u.senha === senha
    );
    if(existe){
        alert("Login OK!")
        window.location.href = "logado.html";
    }else{
        alert("Login inválido!")
    }
}
loginBtn.addEventListener("click",function(){
    entrar();
})

document.querySelector("#register").onclick = () => {
  window.location.href = "register.html";
};