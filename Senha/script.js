let senha = document.getElementById("senha");
let confirmar = document.getElementById("confirmar");
let mensagem = document.getElementById("mensagem");
let cadastrar = document.getElementById("cadastrar");

function validarSenha() {

    let numero = /[0-9]/.test(senha.value);
    let letraMaiuscula = /[A-Z]/.test(senha.value);
    let letraMinuscula = /[a-z]/.test(senha.value);
    let caractereEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha.value);
    let tamanho = senha.value.length >= 12;

    if (!tamanho) {
        mensagem.innerText = "A senha deve ter no mínimo 12 caracteres.";
        mensagem.className = "errado";
        return false;
    }

    if (!letraMaiuscula) {
        mensagem.innerText = "A senha precisa ter letra maiúscula.";
        mensagem.className = "errado";
        return false;
    }

    if (!letraMinuscula) {
        mensagem.innerText = "A senha precisa ter letra minúscula.";
        mensagem.className = "errado";
        return false;
    }

    if (!numero) {
        mensagem.innerText = "A senha precisa ter número.";
        mensagem.className = "errado";
        return false;
    }

    if (!caractereEspecial) {
        mensagem.innerText = "A senha precisa ter caractere especial.";
        mensagem.className = "errado";
        return false;
    }

    if (senha.value !== confirmar.value) {
        mensagem.innerText = "As senhas não coincidem.";
        mensagem.className = "errado";
        return false;
    }

    mensagem.innerText = "Cadastro realizado com sucesso!";
    mensagem.className = "certo";
    return true;
}

confirmar.addEventListener("input", validarSenha);
senha.addEventListener("input", validarSenha);

function mostrarSenha() {

    if (senha.type === "password") {
        senha.type = "text";
        confirmar.type = "text";
    } else {
        senha.type = "password";
        confirmar.type = "password";
    }
}

cadastrar.addEventListener("click", function () {

    if (validarSenha()) {
        alert("Usuário cadastrado com sucesso!");
    }
});