let btn = document.getElementById("enviar")

btn.addEventListener("click", function(event){
    alert("Los datos fueron enviados correctamente");

    event.preventDefault();
})