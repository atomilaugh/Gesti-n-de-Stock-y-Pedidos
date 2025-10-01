const UserRepository = require('../repositories/UserRepositoryMongo');
const { hash, compare } = require('../security/password_encrypter');
const { generate } = require('../security/token_generator');

const userRepo = new UserRepository();

exports.register = async (req, res, next) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password) return res.status(400).json({ message: 'nombre, email, password requeridos' });

    const existing = await userRepo.findByEmail(email);
    if (existing) return res.status(400).json({ message: 'Email ya registrado' });

    const hashed = await hash(password);
    const user = await userRepo.create({ nombre, email, password: hashed, rol });
    res.status(201).json({ id: user._id, nombre: user.nombre, email: user.email, rol: user.rol });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email y password requeridos' });

    const user = await userRepo.findByEmail(email);
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    const valid = await compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = generate({ id: user._id, email: user.email, rol: user.rol });
    res.json({ token });
  } catch (err) {
    next(err);
  }
};
