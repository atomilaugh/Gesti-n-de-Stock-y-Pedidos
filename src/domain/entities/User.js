class User {
  constructor({ id, nombre, email, password, rol = 'vendedor', createdAt }) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.password = password;
    this.rol = rol;
    this.createdAt = createdAt || new Date();
  }
}

module.exports = User;
