
const users = JSON.parse(localStorage.getItem("users")) || [];

const register= document.getElementById("register");


register.addEventListener("click",function(){
   cadastrar();
})

function cadastrar(){
     const user = {
    login: loginInput.value,
    senha: senhaInput.value
  };
   users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Cadastrado com sucesso!")
    window.location.href = "index.html";
}