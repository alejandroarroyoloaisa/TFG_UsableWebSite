const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json())


const url = 'mongodb://localhost:27017/LaFlorida';

mongoose.connect(url)
    .then(() => {
        console.log('Connected successfully to server');

        var db = mongoose.connection;
        const NewSchemaDB = new mongoose.Schema({}, { strict: false });
        const Productos = mongoose.model('Productos', NewSchemaDB, 'Productos');
        const Usuarios = mongoose.model('Usuarios', NewSchemaDB, 'Usuarios');
        const Citas = mongoose.model('Citas', NewSchemaDB, 'Citas');

        app.post('/producto', (req, res) => {
            const { id_producto, nombre, precio, descripcion } = req.body;


            const newProduct = new Productos({
                id_producto,
                nombre,
                precio,
                descripcion,
            });

            newProduct.save()
                .then(doc => {
                    console.log('Inserted document:', doc);
                    res.status(201).send(`Producto añadido con ID: ${doc._id}`);
                })
                .catch(err => {
                    console.error('Error inserting document', err);
                    res.status(500).send('Error al insertar el producto');
                });
        });

        app.listen(3000, () => {
            console.log('Servidor escuchando en el puerto 3000');
        });

        app.get('/productos', (req, res) => {
            Productos.find({})
                .then(docs => {
                    res.json(docs);
                })
                .catch(err => {
                    console.error('Error retrieving documents', err);
                    res.status(500).send('Error al recuperar los productos');
                });
        });

        app.get('/productos/:id_producto', (req, res) => {
            const id_producto = Number(req.params.id_producto);
            console.log(`Buscando producto con id_producto: ${id_producto}`);
            Productos.findOne({ id_producto: id_producto })
                .then(doc => {
                    if (doc) {
                        res.json(doc);
                    } else {
                        console.log('Producto no encontrado');
                        res.status(404).send('Producto no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving document', err);
                    res.status(500).send('Error al recuperar el producto');
                });
        });

        db.on('error', () => console.log("error in connecting database"));
        db.once('open', () => console.log("Connected to Database"));

        app.post("/login", async (request, response) => {
            try {
                const username = request.body.username;
                const password = request.body.password;



                if (!username || !password) {
                    return response.status(400).json({ status: 'error', message: 'Debe ingresar Usuario y Contraseña.' });
                }

                const user = await db.collection('Usuarios').findOne({ username: username });

                if (!user) {
                    return response.status(404).json({ status: 'error', message: 'Usuario no encontrado.' });
                }

                if (user.password !== password) {
                    return response.status(401).json({ status: 'error', message: 'Contraseña inválida.' });
                }


                // Guardar el usuario en la cookie
                return response.json({ status: 'success' });
            }
            catch (error) {
                console.error('Error during login:', error);
                response.status(500).json({ status: 'error', message: 'Ocurrió un error durante el inicio de sesión.' });
            }
        });



        app.get('/usuarios/mascotas', (req, res) => {
            const username = req.query.username;
            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        res.json(user.mascotas);
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });

        app.get('/usuarios/pedidos', (req, res) => {
            const username = req.query.username;
            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user.pedidos.length > 0) {
                        res.json(user.pedidos);
                    } else {
                        res.status(404).send('No se encontraron pedidos para este usuario');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving orders', err);
                    res.status(500).send('Error al recuperar los pedidos');
                });
        });

        app.get('/usuarios/perfil', (req, res) => {
            const username = req.query.username;
            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        res.json(user);
                    } else {
                        res.status(404).send('No se encontraron pedidos para este usuario');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving orders', err);
                    res.status(500).send('Error al recuperar los pedidos');
                });
        });

        app.post('/usuarios/carrito', (req, res) => {
            const username = req.body.username;
            const id_producto = req.body.id_producto;
            const cantidad = parseInt(req.body.cantidad); // Convertir la cantidad a un número

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        // Buscar el producto en el carrito
                        let productoEnCarrito = user.carrito.find(p => p.id_producto == id_producto);

                        if (productoEnCarrito) {
                            // Si el producto ya está en el carrito, aumentar su cantidad
                            productoEnCarrito.cantidad += cantidad;
                        } else {
                            // Si el producto no está en el carrito, agregarlo
                            user.carrito.push({
                                id_producto: id_producto,
                                cantidad: cantidad
                            });
                        }
                        // Indica a Mongoose que el array carrito ha sido modificado
                        user.markModified('carrito');

                        // Guarda el usuario actualizado en la base de datos
                        user.save()
                            .then(() => res.json({ message: 'Producto añadido al carrito' }))
                            .catch(err => {
                                console.error('Error saving user', err);
                                res.status(500).send('Error al guardar el usuario');
                            });
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });

        app.get('/usuarios/carrito', (req, res) => {
            const username = req.query.username;

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        res.json(user.carrito);
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });


        app.delete('/usuarios/carrito', (req, res) => {
            const username = req.body.username;
            const id_producto = req.body.id_producto;

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        // Buscar el índice del producto en el carrito
                        const productoIndex = user.carrito.findIndex(p => p.id_producto == id_producto);

                        if (productoIndex > -1) {
                            // Si el producto está en el carrito, eliminarlo
                            user.carrito.splice(productoIndex, 1);

                            // Indica a Mongoose que el array carrito ha sido modificado
                            user.markModified('carrito');

                            // Guarda el usuario actualizado en la base de datos
                            user.save()
                                .then(() => res.json({ message: 'Producto eliminado del carrito' }))
                                .catch(err => {
                                    console.error('Error saving user', err);
                                    res.status(500).send('Error al guardar el usuario');
                                });
                        } else {
                            res.status(404).send('Producto no encontrado en el carrito');
                        }
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });

        app.delete('/usuarios/carritocompleto', (req, res) => {
            const username = req.body.username;

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        // Vaciar el carrito
                        user.set({ carrito: [] });
                        // Indica a Mongoose que el array carrito ha sido modificado
                        user.markModified('carrito');

                        // Guarda el usuario actualizado en la base de datos
                        user.save()
                            .then(() => res.json({ message: 'Carrito vaciado' }))
                            .catch(err => {
                                console.error('Error saving user', err);
                                res.status(500).send('Error al guardar el usuario');
                            });
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });


        app.put('/usuarios/carrito', (req, res) => {
            const username = req.body.username;
            const id_producto = req.body.id_producto;
            const newQuantity = req.body.cantidad;

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {
                        // Buscar el producto en el carrito
                        const producto = user.carrito.find(p => p.id_producto == id_producto);

                        if (producto) {
                            // Si el producto está en el carrito, actualizar su cantidad
                            producto.cantidad = newQuantity;

                            // Indica a Mongoose que el array carrito ha sido modificado
                            user.markModified('carrito');

                            // Guarda el usuario actualizado en la base de datos
                            user.save()
                                .then(() => res.json({ message: 'Cantidad del producto actualizada en el carrito' }))
                                .catch(err => {
                                    console.error('Error saving user', err);
                                    res.status(500).send('Error al guardar el usuario');
                                });
                        } else {
                            res.status(404).send('Producto no encontrado en el carrito');
                        }
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });


        app.post('/usuarios/pedidos', (req, res) => {
            const username = req.body.username;
            const pedido = req.body.pedido; // Esto debería ser un array de objetos con id_producto y cantidad

            Usuarios.findOne({ username: username })
                .then(user => {
                    if (user) {


                        // Añadir el nuevo pedido al array de pedidos del usuario
                        user.pedidos.push({
                            id_pedido: pedido.id_pedido,
                            fecha: pedido.fecha,
                            precio_total: pedido.precio_total, // Usar el precio total calculado
                            productos: pedido.productos
                        });

                        // Indica a Mongoose que el array pedidos ha sido modificado
                        user.markModified('pedidos');

                        // Guarda el usuario actualizado en la base de datos
                        user.save()
                            .then(() => res.json({ message: 'Pedido añadido' }))
                            .catch(err => {
                                console.error('Error saving user', err);
                                res.status(500).send('Error al guardar el usuario');
                            });
                    } else {
                        res.status(404).send('Usuario no encontrado');
                    }
                })
                .catch(err => {
                    console.error('Error retrieving user', err);
                    res.status(500).send('Error al recuperar el usuario');
                });
        });


        app.get('/citas', (req, res) => {
            // Obtén la fecha de la consulta
            const date = req.query.date;
            // Busca todas las citas para esa fecha
            Citas.find({ fecha: date })
                .then(citas => {
                    console.log(citas);
                    // Devuelve las citas encontradas
                    res.json(citas);
                })
                .catch(err => {
                    console.error('Error retrieving appointments', err);
                    res.status(500).send('Error al recuperar las citas');
                });
        });

        app.get('/citas/usuario', (req, res) => {
            // Obtén la fecha de la consulta
            const username = req.query.username;
            console.log(username)
            // Busca todas las citas para esa fecha
            Citas.find({ username: username })
                .then(citas => {
                    console.log(citas);
                    // Devuelve las citas encontradas
                    res.json(citas);
                })
                .catch(err => {
                    console.error('Error retrieving appointments', err);
                    res.status(500).send('Error al recuperar las citas');
                });
        });

        app.post('/citas', (req, res) => {
            const { fecha, hora, username } = req.body;

            const newAppointment = new Citas({
                fecha,
                hora,
                username
            });

            newAppointment.save()
                .then(appointment => {

                    res.json(appointment);
                })
                .catch(err => {
                    console.error('Error saving appointment', err);
                    res.status(500).send('Error al guardar la cita');
                });
        });

        // Obtener todos los usuarios (solo para admin)
        app.get('/usuarios', (req, res) => {
            Usuarios.find({}, 'username nombre')
                .then(users => res.json(users))
                .catch(err => res.status(500).send('Error al recuperar usuarios'));
        });

        // Obtener mensajes entre dos usuarios
        app.get('/chat/mensajes', (req, res) => {
            const { usuario1, usuario2 } = req.query;
            // Siempre buscar en el usuario que NO es admin
            const userToQuery = usuario1 === 'admin' ? usuario2 : usuario1;
            Usuarios.findOne({ username: userToQuery })
                .then(user => {
                    if (!user) return res.status(404).send('Usuario no encontrado');
                    // Filtra mensajes entre usuario1 y usuario2
                    const mensajes = (user.mensajes || []).filter(
                        m =>
                            (m.emisor === usuario1 && m.receptor === usuario2) ||
                            (m.emisor === usuario2 && m.receptor === usuario1)
                    );
                    res.json(mensajes);
                })
                .catch(err => res.status(500).send('Error al recuperar mensajes'));
        });

        // Enviar mensaje (guarda en ambos usuarios)
        app.post('/chat/enviar', async (req, res) => {
            const { emisor, receptor, mensaje, fecha, hora, leido } = req.body;
            try {
                const userToUpdate = emisor === 'admin' ? receptor : emisor;
                await Usuarios.updateOne(
                    { username: userToUpdate },
                    { $push: { mensajes: { emisor, receptor, mensaje, fecha, hora, leido: leido === true || leido === 'true' ? true : false } } }
                );
                res.json({ status: 'ok' });
            } catch (err) {
                res.status(500).send('Error al enviar mensaje');
            }
        });

        app.post('/chat/marcarleido', async (req, res) => {
            const { usuario1, usuario2 } = req.body;
            // usuario1 es el que está leyendo, usuario2 es el otro participante
            const userToUpdate = usuario1 === 'admin' ? usuario2 : usuario1;
            try {
                // Actualiza todos los mensajes recibidos por usuario1 y enviados por usuario2 a leido: true
                await Usuarios.updateOne(
                    { username: userToUpdate, "mensajes.emisor": usuario2, "mensajes.receptor": usuario1 },
                    { $set: { "mensajes.$[elem].leido": true } },
                    { arrayFilters: [{ "elem.emisor": usuario2, "elem.receptor": usuario1, "elem.leido": false }] }
                );
                res.json({ status: 'ok' });
            } catch (err) {
                res.status(500).send('Error al marcar mensajes como leídos');
            }
        });


        app.delete('/citas', (req, res) => {
            const { username, fecha, hora } = req.body;
            // Busca y elimina la cita del usuario con esa fecha y hora
            Citas.findOneAndDelete({ username: username, fecha: fecha, hora: hora })
                .then(cita => {
                    if (cita) {
                        res.json({ message: 'Cita eliminada correctamente' });
                    } else {
                        res.status(404).send('Cita no encontrada');
                    }
                })
                .catch(err => {
                    console.error('Error al eliminar la cita', err);
                    res.status(500).send('Error al eliminar la cita');
                });
        });

        app.get('/citas/todas', (req, res) => {
            Citas.find({})
                .then(citas => res.json(citas))
                .catch(err => res.status(500).send('Error al recuperar las citas'));
        });
    })
    .catch(err => {
        console.error('Error connecting to MongoDB', err);
    });


app.post('/solicitar-registro', (req, res) => {
    return res.status(200).json({ status: 'OK' });
});