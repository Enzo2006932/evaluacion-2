const inputnombre = document.getElementById('nombre');
const inputapellido = document.getElementById('apellido');
const inputcargo = document.getElementById('cargo');
const inputcorreo = document.getElementById('correo');

const btnRegistrar = document.getElementById('btnRegistrar');
const btnFiltrar = document.getElementById('btnFiltrar');

const errorNombre = document.getElementById('errorNombre');
const errorApellido = document.getElementById('errorApellido');
const errorCargo = document.getElementById('errorCargo');
const errorCorreo = document.getElementById('errorCorreo');

const resultado = document.getElementById('resultado');
const divresultado = document.getElementById('divresultado');

const filtro = document.getElementById('filtro');

let usuariosRegistrados = [];

function limpiarErrores() {
    errorNombre.textContent = '';
    errorApellido.textContent = '';
    errorCargo.textContent = '';
    errorCorreo.textContent = '';

    inputnombre.classList.remove('invalido', 'valido');
    inputapellido.classList.remove('invalido', 'valido');
    inputcargo.classList.remove('invalido', 'valido');
    inputcorreo.classList.remove('invalido', 'valido');
}

function mostrarError(elementoError, elementoInput, mensaje) {
    elementoError.textContent = mensaje;
    elementoInput.classList.add('invalido');
    elementoInput.classList.remove('valido');
}

function marcarValido(elementoInput) {
    elementoInput.classList.add('valido');
    elementoInput.classList.remove('invalido');
}

function validarNombre() {
    const nombre = inputnombre.value.trim(); 
    if (nombre === '') {
        mostrarError(errorNombre, inputnombre, 'El nombre es obligatorio');
        return false;
    }
    if (nombre.length < 3) {
        mostrarError(errorNombre, inputnombre, 'El nombre debe tener al menos 3 caracteres');
        return false;
    }
    marcarValido(inputnombre);
    return true;
}

function validarApellido() {
    const apellido = inputapellido.value.trim();
    if (apellido === '') {
        mostrarError(errorApellido, inputapellido, 'El apellido es obligatorio');
        return false;
    }
    if (apellido.length < 3) {
        mostrarError(errorApellido, inputapellido, 'El apellido debe tener al menos 3 caracteres');
        return false;
    }
    marcarValido(inputapellido);
    return true;
}

function validarCargo() {
    const cargo = inputcargo.value.trim();
    if (cargo === '') {
        mostrarError(errorCargo, inputcargo, 'El cargo es obligatorio');
        return false;
    }
    if (cargo.length < 3) {
        mostrarError(errorCargo, inputcargo, 'El cargo debe tener al menos 3 caracteres');
        return false;
    }
    marcarValido(inputcargo);
    return true;
}

function validarCorreo() {
    const correo = inputcorreo.value.trim();
    if (correo === '') {
        mostrarError(errorCorreo, inputcorreo, 'El correo es obligatorio');
        return false;
    }
    if (!correo.includes('@empresa.cl')) {
        mostrarError(errorCorreo, inputcorreo, 'El correo debe ser del dominio @empresa.cl');
        return false;
    }
    marcarValido(inputcorreo);
    return true;
}

function registrar() {
    divresultado.style.display = 'none';
    limpiarErrores();

    let nombre = inputnombre.value.trim();
    let apellido = inputapellido.value.trim();
    let cargo = inputcargo.value.trim();
    let correo = inputcorreo.value.trim();

    let nombreOK = validarNombre();
    let apellidoOK = validarApellido();
    let cargoOK = validarCargo();
    let correoOK = validarCorreo();

    if (nombreOK && apellidoOK && cargoOK && correoOK) {
        usuariosRegistrados.push({ nombre, apellido, cargo, correo });
        mostrarListadoUsuarios();
        
        inputnombre.value = '';
        inputapellido.value = '';
        inputcargo.value = '';
        inputcorreo.value = '';
        limpiarErrores();
    }
}

function mostrarListadoUsuarios(filtrar = false) {
    let textoFiltro = filtrar ? filtro.value.trim().toLowerCase() : "";

    resultado.innerHTML = '<h3>Usuarios Registrados:</h3>';
    
    if (usuariosRegistrados.length === 0) {
        divresultado.style.display = 'none';
        return;
    }

    const ul = document.createElement('ul');
    let contadorVisual = 1;

    usuariosRegistrados.forEach((u, index) => {
        const cumpleFiltro = u.nombre.toLowerCase().includes(textoFiltro) ||
                             u.cargo.toLowerCase().includes(textoFiltro);

        if (cumpleFiltro) {
            const li = document.createElement('li');
            li.className = 'item-usuario';

            const spanTexto = document.createElement('span');
            spanTexto.textContent = `${contadorVisual}. ${u.nombre} ${u.apellido} - ${u.cargo} - ${u.correo}`;
            contadorVisual++;

            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.className = 'btn-eliminar';
            btnEliminar.addEventListener('click', () => eliminarUsuario(index));

            li.appendChild(spanTexto);
            li.appendChild(btnEliminar);
            ul.appendChild(li);
        }
    });

    resultado.appendChild(ul);
    divresultado.style.display = 'block';
    divresultado.scrollIntoView({ behavior: 'smooth' });
}

function eliminarUsuario(index) {
    if (confirm("¿Estás seguro de que deseas eliminar este usuario?")) {
        usuariosRegistrados.splice(index, 1);
        mostrarListadoUsuarios();
    }
}

btnRegistrar.addEventListener('click', registrar);
btnFiltrar.addEventListener('click', () => mostrarListadoUsuarios(true));
