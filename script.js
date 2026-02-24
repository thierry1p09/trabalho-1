function gerarMensagem() {

    let nome = document.getElementById("nomeUsuario").value;

    if(nome === "") {
        document.getElementById("resultado").innerText = 
        "Por favor, digite seu nome!";
    } else {

        let mensagem = nome + 
        ", animes para todo gosto e de todos tipos";

        document.getElementById("resultado").innerText = mensagem;
    }
}
