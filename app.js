//Referencias al DOM
const $btnAgregar = document.querySelector("#btnAgregar")
const $tareaInput = document.querySelector("#tareaInput")
const $listaTareas = document.querySelector("#listaTareas")
const $mostrarError = document.querySelector("#mostrarError")

$btnAgregar.addEventListener("click", function () {

    const TIEMPO_MENSAJE_ERROR = 2000;

    const tareaInput = $tareaInput.value.trim();

    if (tareaInput === "") {
        $mostrarError.textContent = "El campo no puede estar vacio"
        setTimeout(() => $mostrarError.textContent = "", TIEMPO_MENSAJE_ERROR);
        return;
    }

    //Crear tarea
    const li = document.createElement("li");

    li.textContent = tareaInput;

    $listaTareas.appendChild(li);

    $tareaInput.value = "";

    //Marcar la tarea como completada
    function MarcarCompletada(li){
        li.classList.toggle("completada")
    }

    li.addEventListener("click", function () {
        MarcarCompletada(li)
    })


    //Eliminar tarea
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";

    li.appendChild(btnEliminar);

    function eliminarTarea(e){
        e.stopPropagation();
        li.remove();
    }

    btnEliminar.addEventListener("click", function (e) {
        eliminarTarea(e)
    })

});