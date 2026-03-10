function llamarMozo(){

let mesa = new URLSearchParams(window.location.search).get("mesa")

let mensaje = "La mesa " + mesa + " solicita un mozo."

let telefono = "5491164498340"

let url = "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensaje)

window.open(url)

}