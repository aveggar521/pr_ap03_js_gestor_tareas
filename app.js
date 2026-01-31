const $btnAgregar = document.querySelector("#btnAgregar")
const $tareaInput = document.querySelector("#tareaInput")
const $listaTareas = document.querySelector("#listaTareas")

$btnAgregar.addEventListener("click", function () {


    const tareaInput = $tareaInput.value.trim();

    if (tareaInput === "") {
        alert("El campo no puede estar vacio");
        return;
    }

    //Crear tarea
    const li = document.createElement("li");

    li.textContent = tareaInput;

    $listaTareas.appendChild(li);

    $tareaInput.value = "";


    li.addEventListener("click", function () {
        li.classList.toggle("completada")
    })

    //Eliminar tarea
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";

    li.appendChild(btnEliminar);

    btnEliminar.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
    })

});