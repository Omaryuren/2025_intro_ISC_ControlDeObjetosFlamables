let nombre = "Omar, ¿que vas a verificar?"
console.log(`bienvenido ${nombre}`);

const listaItems = document.getElementById("listaItems");
const itemInput = document.getElementById("itemInput");

function agregarItem() {
    const nuevoItem = itemInput.value;
    console.log(nuevoItem)
    if (nuevoItem ==="") {
        alert(" ingrese un nombre valido. ")
        return;
    }
    //crear nuevo elemento

    const li = document.createElement("li");
    li.className = "item-elemento";
    const itemSpan = document.createElement("span");
    itemSpan.textContent = nuevoItem;
    li.appendChild(itemSpan);
    listaItems.appendChild(li);

    //crear boton de eliminar
    const accionesDiv = document.createElement("div");
    accionesDiv.className = "acciones";

    //boton de editar
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.onclick = () => editarItem(li, itemSpan);
    accionesDiv.appendChild(btnEditar);

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.onclick =() => eliminarItem(li);
    accionesDiv.appendChild(btnEliminar);
    li.appendChild(accionesDiv);

    //limpiar cuadro de texto
    itemInput.value = "";

  
}
