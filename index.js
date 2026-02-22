precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

// Se declara como constante para poder ser usada dentro de las funciones
const cantidadSpan = document.querySelector(".cantidad");
btnAumentar = document.getElementById('btn-aumentar');
btnDisminuir = document.getElementById('btn-disminuir');
totalSpan = document.querySelector(".valor-total");

// Función para aumentar la cantidad
function aumentarCantidad() {
    let cantidad = Number(cantidadSpan.innerHTML);
    cantidad += 1;
    cantidadSpan.innerHTML = cantidad;

    // Actualizar el valor total
    totalSpan.innerHTML = cantidad * precio;
}

// Función para disminuir la cantidad
function disminuirCantidad() {
    let cantidad = Number(cantidadSpan.innerHTML);
    // Valida que el valor no sea menor a 0
    if (cantidad > 0) {
        cantidad -= 1;
        cantidadSpan.innerHTML = cantidad;
    }

    // Actualizar el valor total
    totalSpan.innerHTML = cantidad * precio;
}

// Llamados de funciones correspondientes a cada boton
btnAumentar.onclick = aumentarCantidad;
btnDisminuir.onclick = disminuirCantidad;






