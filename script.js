//ouvir o evento de quando sair d campo
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepinformado = elemento.value;
// validar cep
if(!(cepinformado.length == 8))
    return;

//fazer a busca no viacep
//promessa que o fetch vai buscar esse recusro 
fetch(`https://viacep.com.br/ws/${cepinformado}/json/`)
 .then(response => response.json())
 .then(data => {
    //prcessamento da pagina
    if(!data.erro){
        document.getElementById('logradouro').value = data.logradouro; 
        document.getElementById('bairro').value = data.bairro; 
        document.getElementById('cidade').value = data.localidade; 
        document.getElementById('estado').value = data.uf; 


    }else {
        alert("cep não encontrado")
    }

 })
.catch(error => console.error("erro ao buscar o cep:", error));
})

function cadastrar() {
    let nomeCompleto =document.getElementById("nomeCompleto").value;
    localStorage.setItem("nomeCompleto",nomeCompleto);
    let email =document.getElementById("email").value;
    localStorage.setItem("email",email);
    let logradouro =document.getElementById("logradouro").value;
    localStorage.setItem("logradouro",logradouro);
    let bairro =document.getElementById("bairro").value;
    localStorage.setItem("bairro",bairro);
    let cidade =document.getElementById("cidade").value;
    localStorage.setItem("cidade",cidade);
    let estado =document.getElementById("estado").value;
    localStorage.setItem("estado",estado);
    console.log(localStorage);
}

