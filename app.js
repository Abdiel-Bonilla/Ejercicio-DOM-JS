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
};
