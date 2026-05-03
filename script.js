console.log("JS carregou");
const form = document.getElementById('loginForm')

if(form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const usuario = document.getElementById("usuario").value;
        const senha = document.getElementById("senha").value;
        const erro = document.getElementById("erro");

        if (usuario === "admin" && senha === "lutedefu9213") {

            localStorage.setItem("logado", "true"); 

            window.location.href = "index.html";// redireciona
        } else {
            erro.innerText = "Usuário ou senha incorretos!";
        }
        });
    } 

    document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const destino = this.href;

    document.body.classList.add("fade-out");

    setTimeout(() => {
      window.location.href = destino;
    }, 500); // mesmo tempo do CSS
  });
});