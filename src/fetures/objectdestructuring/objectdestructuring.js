// Objeto de ejemplo
const person = {
    name: 'Emmanuel',
    age: 18,
    city: 'Medellin',
    profession: 'Desarrollador'
};

// Elementos del DOM
const input = document.getElementById('name');
const tbody = document.querySelector('tbody');
const emptyState = document.getElementById('emptyState');
const btnAdd = document.getElementById('btnAdd');

// Evento del botón
btnAdd.addEventListener('click', addData);

function addData() {
    const campo = input.value.trim().toLowerCase();

    tbody.innerHTML = '';
    emptyState.classList.add('d-none');

    // 🔥 Destructuring del objeto
    const { name, age, city, profession } = person;

    if (campo === "name") {
        mostrarResultado(name);
    } 
    else if (campo === "age") {
        mostrarResultado(age);
    } 
    else if (campo === "city") {
        mostrarResultado(city);
    } 
    else if (campo === "profession") {
        mostrarResultado(profession);
    } 
    else {
        mostrarError("Propiedad no encontrada");
    }
}

function mostrarResultado(valor) {
    tbody.innerHTML = `
        <tr>
            <td class="text-success fw-bold">${valor}</td>
        </tr>
    `;
}

function mostrarError(mensaje) {
    emptyState.classList.remove('d-none');
    emptyState.innerHTML = `
        <p class="text-danger fw-bold mb-0">${mensaje}</p>
    `;
}
