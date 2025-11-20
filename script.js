// Cargar datos del localStorage
let alcancia = {
    saldo: 0,
    totalAhorros: 0,
    totalRetiros: 0
};

let guardado = JSON.parse(localStorage.getItem("alcancia"));
if (guardado) {
    alcancia = guardado;
}

document.getElementById("saldo").textContent = alcancia.saldo;
mostrarMovimientos();


document.getElementById("btnGuardar").onclick = function () {
    let cantidad = Number(document.getElementById("cantidadSelect").value);

    alcancia.saldo += cantidad;
    alcancia.totalAhorros += cantidad;

    guardar();
    actualizarPantalla();
};

document.getElementById("btnRetirar").onclick = function () {
    let cantidad = Number(document.getElementById("retiroInput").value);

    if (cantidad <= 0) {
        alert("Ingresa una cantidad válida");
        return;
    }
    if (cantidad > alcancia.saldo) {
        alert("No tienes suficiente saldo.");
        return;
    }

    alcancia.saldo -= cantidad;
    alcancia.totalRetiros += cantidad;

    guardar();
    actualizarPantalla();
};

function guardar() {
    localStorage.setItem("alcancia", JSON.stringify(alcancia));
}


function actualizarPantalla() {
    document.getElementById("saldo").textContent = alcancia.saldo;
    mostrarMovimientos();
}


function mostrarMovimientos() {
    document.getElementById("listaMovimientos").innerHTML = `
        <li>💎 Ahorros: $${alcancia.totalAhorros}</li>
        <li>💸 Retiros: $${alcancia.totalRetiros}</li>
    `;
}
