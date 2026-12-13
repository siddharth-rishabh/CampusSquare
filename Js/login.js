const username = document.querySelector("#username");
const password = document.querySelector("#password");
const loginForm = document.querySelector("#login-form");
const showBtn = document.querySelector("#password-toggle");
const erroDiv = document.querySelector("#login-error");

const testUsername = "siddharth_karn";
const testPassword = "test123";

showBtn.addEventListener("click",()=>{
    if(password.type=="password"){
        password.type = "text";
        showBtn.textContent="Hide";
    }else{
        password.type = "password";
        showBtn.textContent="Show";
    }
});

loginForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    erroDiv.textContent="";
    if(username.value ==="" || password.value===""){
        erroDiv.textContent= "username or password can not be empty!!";
        return;
    }
    if(username.value === testUsername && password.value === testPassword){
        alert("Login Successfull!");
        window.location.replace("/index.html");
    }else{
        erroDiv.textContent="Username or Password is not correct!!";
        return;
    }
})