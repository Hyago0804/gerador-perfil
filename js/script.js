function criarPerfil() {

    let nome = document.getElementById("nomePerfil").value;
    let idade = document.getElementById("idadePerfil").value;
    let area = document.getElementById("areaPerfil").value;

    if (nome.trim() === "") {
        alert("Por favor, preencha o seu nome!");
        return;
    }

    if (idade === "") {
        alert("Por favor, preencha com a sua idade!");
        return;
    }
     if (area === "") {
        alert("Por favor, escolha uma área !");
        return;
    }
    let imagem;

    if (area === "Programação") {
        imagem = "imagens/programador.png";
    }
    else if (area === "Mecanica") {
        imagem = "imagens/mecanico.png";
    }
    else if (area === "Gastronomia") {
        imagem = "imagens/cozinheiro.png";
    }
    else if (area === "Design") {
        imagem = "imagens/design.png";
    }

    document.getElementById("resultado").innerHTML =
        "<div class='card'>" +
            "<img class='fotoPerfil' src='" + imagem + "'>" +
            "<h2>" + nome + "</h2>" +
            "<p>Idade: " + idade + "</p>" +
            "<p>Área: " + area + "</p>" +
        "</div>";
}


function mostrarNome() {

    let nome = document.getElementById("nomePerfil").value;

    document.getElementById("nomeDigitado").innerHTML =
        "Olá, " + nome + " Seja bem-vindo(a)!";
}


function mostrarIdade() {

    let idade = document.getElementById("idadePerfil").value;

    document.getElementById("idadeDigitada").innerHTML =
        "Você digitou: " + idade + " anos";

}
function resetarPagina() {

    document.getElementById("nomePerfil").value = "";
    document.getElementById("idadePerfil").value = "";
    document.getElementById("areaPerfil").value = "";

    document.getElementById("nomeDigitado").innerHTML = "";
    document.getElementById("idadeDigitada").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
}