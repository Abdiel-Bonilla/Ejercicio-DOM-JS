const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const buildCard = ({ id, titulo, tag, fav = 0 }) => {
    const tarea = document.createElement('li');
    tarea.className = 'card';
    tarea.dataset.id = id || `t${Date.now()}`;
    tarea.dataset.tag = tag;
    tarea.dataset.fav = fav;
    tarea.innerHTML = `
        <div class="card__head">
            <span class="badge">${tag}</span>
            <div class="actions">
                <button class="icon" type="button" data-action="fav" aria-label="Marcar favorito">${fav === 1 ? '★' : '☆'}</button>
                <button class="icon" type="button" data-action="done" aria-label="Marcar completada">✓</button>
                <button class="icon danger" type="button" data-action="del" aria-label="Eliminar">🗑</button>
            </div>
        </div>
        <p class="card__title">${titulo}</p>
    `;
    return tarea;
};

// Agregar elementos al DOM de forma dinámica
const btnAgregar = $('#btnAgregar');
const listaTareas = $('#listaTareas');
const emptyState = $('#emptyState');

btnAgregar.addEventListener('click', (e) => {
    e.preventDefault();
    const inputTitulo = $('#inputTitulo');
    const selectTag = $('#selectTag');
    const titulo = inputTitulo.value.trim();
    const tag = selectTag.value;
    if (titulo === '') {
        alert('Por favor, ingresa un título para la tarea');
        return;
    }
    const nuevaTarea = buildCard({
        id: `t${Date.now()}`,
        titulo: titulo,
        tag: tag,
        fav: 0
    });
    listaTareas.append(nuevaTarea);
    inputTitulo.value = '';
    actualizarStats();
});

// Eliminar tareas
listaTareas.addEventListener('click', (e) => {
    emptyState.classList.add('is-hidden');
    const eliminar = e.target.closest('[data-action="del"]');
    const tarea = eliminar.closest('.card');
    if (!eliminar)return;
    eliminarTarea(tarea);
});

const eliminarTarea = (tarea) => {
        tarea.remove();
        actualizarStats();
    const totalTareas = listaTareas.children.length;

    if (totalTareas === 0) {
        emptyState.classList.remove('is-hidden');
    }
};

//Marcar tarea como completada
listaTareas.addEventListener('click', (e) => {
    const completada = e.target.closest('[data-action="done"]');
    const tarea = completada.closest('.card');
    if (!completada)return;
    marcarCompletada(tarea);
});

const marcarCompletada = (tarea) => {
    tarea.classList.toggle('is-done');
};

// Marcar tarea como favorita
listaTareas.addEventListener('click', (e) => {
    const fav = e.target.closest('[data-action="fav"]');
    const tarea = fav.closest('.card');
    if (!fav) return;
    marcarFavorita(tarea);
});

const marcarFavorita = (tarea) => {
    const isFav = tarea.dataset.fav === '1';
    tarea.dataset.fav = isFav ? '0' : '1';
    const favButton = tarea.querySelector('[data-action="fav"]');
    favButton.textContent = isFav ? '☆' : '★';
    actualizarStats();
};

// Filtrar tareas por etiqueta y favoritos
const filtros = $$('.chip');

filtros.forEach(filtro => {
    filtro.addEventListener('click', () => {
        filtroActual = filtro.dataset.filter;
        filtros.forEach(f => f.classList.remove('is-active'));
        filtro.classList.add('is-active');
        actualizarVista();
        actualizarStats();
    });
});

const aplicarFiltro = (tipoFiltro) => {
    const tareas = $$('#listaTareas .card');
    tareas.forEach(tarea => {
        const tag = tarea.dataset.tag;
        const fav = tarea.dataset.fav;
        if (tipoFiltro === "all") {
            tarea.style.display = "block";
        }
        else if (tipoFiltro === "fav") {
            tarea.style.display = fav === "1" ? "block" : "none";
        }
        else {
            tarea.style.display = tag === tipoFiltro ? "block" : "none";
        }
    });
};

//Buscar tareas por texto
const inputBuscar = $('#inputBuscar');
let filtroActual = "all";

inputBuscar.addEventListener('input', () => {
    actualizarVista();
    actualizarStats();
});

const actualizarVista = () => {
    const texto = inputBuscar.value.toLowerCase();
    const tareas = $$('#listaTareas .card');
    let visibles = 0;
    tareas.forEach(tarea => {
        const titulo = tarea.querySelector('.card__title').textContent.toLowerCase();
        const tag = tarea.dataset.tag;
        const fav = tarea.dataset.fav;
        let coincideFiltro = false;
        if (filtroActual === "all") {
            coincideFiltro = true;
        }
        else if (filtroActual === "fav") {
            coincideFiltro = fav === "1";
        }
        else {
            coincideFiltro = tag === filtroActual;
        }
        const coincideBusqueda = titulo.includes(texto);
        if (coincideFiltro && coincideBusqueda) {
            tarea.style.display = "block";
            visibles++;
        } else {
            tarea.style.display = "none";
        }
    });
    // mensaje si no hay tareas visibles
    if (visibles === 0) {
        emptyState.classList.remove('is-hidden');
    } else {
        emptyState.classList.add('is-hidden');
    }
};

//Limpiar busqueda y filtros
const btnLimpiarBuscar = $('#btnLimpiarBuscar');

btnLimpiarBuscar.addEventListener('click', () => {
    // limpiar texto
    inputBuscar.value = "";
    // regresar filtro a "Todas"
    filtroActual = "all";
    // actualizar estilos de los botones
    filtros.forEach(f => f.classList.remove('is-active'));
    document.querySelector('[data-filter="all"]').classList.add('is-active');
    // actualizar lista
    actualizarVista();
    actualizarStats();
});

//Actualizar estadísticas
const statTotal = $('#statTotal');
const statVisibles = $('#statVisibles');
const statFavs = $('#statFavs');

const actualizarStats = () => {
    const tareas = $$('#listaTareas .card');
    const total = tareas.length;
    const visibles = tareas.filter(t => t.style.display !== "none").length;
    const favoritas = tareas.filter(t => t.dataset.fav === "1").length;
    statTotal.textContent = total;
    statVisibles.textContent = visibles;
    statFavs.textContent = favoritas;
};

//Estado vacio
//Ya fue inplementado en cada punto anterior

actualizarStats();