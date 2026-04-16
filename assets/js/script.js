let btn = document.getElementById("enviar")

btn.addEventListener("click", function(event){
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let email = document.getElementById("email").value;
    let fechaNac = document.getElementById("fechaNac").value;
    let pais = document.getElementById("pais").value;
    let fruta = document.querySelector('input[name="fruta"]:checked').value;
    alert("\nNombre:"+nombre+ "\nApellido: " + apellido+ "\nEmail: "+ email + "\nFecha: "+ fechaNac+ "\nPais de Origen: "+pais+ "\nFruta: "+fruta);

    event.preventDefault();
})