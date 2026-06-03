const btnEntrar = document.getElementById('btnEntrar');
const check1 = document.getElementById('extraCheck');
const check2 = document.getElementById('terms');      
const userInp = document.getElementById('username');
const passInp = document.getElementById('password');
const mensajeAdmin = document.getElementById('administrador');
const listaPaises = document.getElementById('paises');
const listaRegiones = document.getElementById('regiones');

let datosPaises = [];

function inicializarJuegoSiExiste() {
    const urlParams = new URLSearchParams(window.location.search);
    const userId = urlParams.get('id'); 
    const iframeJuego = document.getElementById('frameJuego');

    if (userId && iframeJuego) {
        iframeJuego.src = `/juego/index.html?id=${userId}`;
        console.log(`Juego de Unity cargado para el usuario ID: ${userId}`);
    }
}

function validarTodo() {
    if (!userInp || !passInp || !listaPaises || !listaRegiones || !check1 || !check2 || !btnEntrar) return;

    const loginOk = userInp.value !== "" && passInp.value !== "";
    const selectsOk = listaPaises.value !== "" && listaRegiones.value !== "";
    const checksOk = check1.checked && check2.checked;

    if (loginOk && selectsOk && checksOk) {
        btnEntrar.disabled = false;
    } else {
        btnEntrar.disabled = true;
    }
}

if (userInp) userInp.oninput = validarTodo;
if (passInp) passInp.oninput = validarTodo;
if (check1) check1.onclick = validarTodo;
if (check2) check2.onclick = validarTodo;
if (listaRegiones) listaRegiones.onchange = validarTodo;

if (btnEntrar) {
    btnEntrar.onclick = async function(evento) {
        evento.preventDefault();
        try {
            const respuesta = await fetch('/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: userInp.value, password: passInp.value })
            });

            const datos = await respuesta.json();

            if (respuesta.ok && datos.login) {
                alert("¡Bienvenido!");
                window.location.href = "../tags/index.html?id=" + datos.id;
            } else {
                alert(datos.message || "Usuario o contraseña incorrectos.");
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión con el servidor.");
        }
    };
}

async function cargarPaises() {
    if (!listaPaises) return; 
    
    try {
        const respuesta = await fetch('/Scripts/data.json'); 
        datosPaises = await respuesta.json();

        datosPaises.forEach((pais, indice) => {
            let opcion = document.createElement('option');
            opcion.value = indice;
            opcion.text = pais.countryName;
            listaPaises.appendChild(opcion);
        });
    } catch (e) {
        console.log("No se pudo cargar data.json en esta vista.");
    }
}

if (listaPaises) {
    listaPaises.onchange = function() {
        if (!listaRegiones) return;
        listaRegiones.innerHTML = '<option value="">-Selecciona una region-</option>';
        const indiceElegido = listaPaises.value;
        if (indiceElegido !== "") {
            const regiones = datosPaises[indiceElegido].regions;
            
            regiones.forEach(region => {
                let opcion = document.createElement('option');
                opcion.value = region.shortCode;
                opcion.text = region.name;
                listaRegiones.appendChild(opcion);
            });
            listaRegiones.disabled = false;
        } else {
            listaRegiones.disabled = true;
        }
        validarTodo();
    };
}

async function fetchEverything() {
  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    console.log("Datos de Aiven:", data);
  } catch (error) {
    console.error("Error:", error);
  }
}

cargarPaises();
fetchEverything();
document.addEventListener("DOMContentLoaded", () => {
    inicializarJuegoSiExiste();
});