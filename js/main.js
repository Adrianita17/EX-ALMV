let cantidadPendientes = 0;
let cantidadRealizadas = 0;

document.addEventListener('DOMContentLoaded', () => {
    const btnAgregar = document.getElementById('btn-agregar-tarea');

    const seccionPendientes = document.getElementById('pendientes');
    const seccionRealizadas = document.getElementById('realizadas');

    const listaPendientes = seccionPendientes.querySelector('.lista-simple');
    const listaRealizadas = seccionRealizadas.querySelector('.lista-simple');

    const tituloPendientes = seccionPendientes.querySelector('h2');
    const tituloRealizadas = seccionRealizadas.querySelector('h2');

    cantidadPendientes = listaPendientes.children.length;
    cantidadRealizadas = listaRealizadas.children.length;

    function actualizarTitulos() {
        tituloPendientes.textContent = 'Pendientes (' + cantidadPendientes + ')';
        tituloRealizadas.textContent = 'Realizadas (' + cantidadRealizadas + ')';
    }

    function configurarTarea(li) {
        li.addEventListener('click', () => {
            if (li.parentElement === listaPendientes) {
                listaPendientes.removeChild(li);
                listaRealizadas.appendChild(li);
                li.classList.add('realizada');
                cantidadPendientes--;
                cantidadRealizadas++;
            } else {
                listaRealizadas.removeChild(li);
                listaPendientes.appendChild(li);
                li.classList.remove('realizada');
                cantidadRealizadas--;
                cantidadPendientes++;
            }
            actualizarTitulos();
        });
    }


    const tareasIniciales = listaPendientes.querySelectorAll('li');
    tareasIniciales.forEach(li => configurarTarea(li));

    actualizarTitulos();

    btnAgregar.addEventListener('click', () => {
        const descripcion = prompt('Descripción:');
        if (!descripcion) {
            return;
        }

        let prioridad = prompt('Prioridad (alta, media, baja):');
        if (!prioridad) {
            prioridad = 'baja';
        }

        const li = document.createElement('li');
        li.textContent = descripcion + ' - Prioridad:' + prioridad.toLowerCase();

        configurarTarea(li);
        listaPendientes.appendChild(li);
        cantidadPendientes++;
        actualizarTitulos();
    });
});
