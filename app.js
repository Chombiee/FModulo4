// ======================================
// Clase AdministradorUsuarios
// ======================================
class AdministradorUsuarios {
    constructor() {
        this.usuarios = [];
        this.cargarDatos();
    }

    // Cargar datos desde el endpoint
    cargarDatos() {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');
        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                this.usuarios = JSON.parse(xhr.responseText);
                console.log('Usuarios cargados correctamente');
            } else {
                console.log('Error al cargar usuarios');
            }
        };
    }

    // Listar nombres de todos los usuarios
    listarNombres() {
        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
        });
    }

    // Información básica por nombre
    buscarInfoBasica() {
        const nombre = prompt('Ingrese el nombre del usuario');
        const usuario = this.usuarios.find(u => u.name === nombre);

        if (usuario) {
            console.log('Username:', usuario.username);
            console.log('Email:', usuario.email);
        } else {
            console.log('Usuario no encontrado');
        }
    }

    // Dirección completa por nombre
    buscarDireccion() {
        const nombre = prompt('Ingrese el nombre del usuario');
        const usuario = this.usuarios.find(u => u.name === nombre);

        if (usuario) {
            console.log('Dirección:', usuario.address);
        } else {
            console.log('Usuario no encontrado');
        }
    }

    // Información avanzada por nombre
    buscarInfoAvanzada() {
        const nombre = prompt('Ingrese el nombre del usuario');
        const usuario = this.usuarios.find(u => u.name === nombre);

        if (usuario) {
            console.log('Teléfono:', usuario.phone);
            console.log('Sitio web:', usuario.website);
            console.log('Compañía:', usuario.company);
        } else {
            console.log('Usuario no encontrado');
        }
    }

    // Listar compañías y catchphrase
    listarCompanias() {
        this.usuarios.forEach(usuario => {
            console.log(
                usuario.company.name + ' - ' + usuario.company.catchPhrase
            );
        });
    }

    // Listar nombres ordenados alfabéticamente
    listarOrdenados() {
        const nombres = this.usuarios.map(u => u.name).sort();
        nombres.forEach(nombre => console.log(nombre));
    }
}

// Instancia global
const admin = new AdministradorUsuarios();
