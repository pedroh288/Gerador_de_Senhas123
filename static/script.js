
async function gerarSenha(){
    const site = document.getElementById("site").value;
    const semente = document.getElementById("semente").value;

    const response = await fetch("/gerar", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            site,
            semente
        })
    });

    const data = await response.json();

    document.getElementById("senha").innerText = data.senha;
}

function copiarSenha(){
    const senha = document.getElementById("senha").innerText;

    navigator.clipboard.writeText(senha);

    alert("Senha copiada!");
}
