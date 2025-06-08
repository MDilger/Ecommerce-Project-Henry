USUARIO
---------
id_usuario (PK)
nombre
apellido
email
contraseña_hash
direccion
rol isAdmin
orden de compra id


Relación:


1 a N con Orden


Solo los usuarios con rol = 'administrador' pueden modificar productos




PRODUCTO
---------
id_producto (PK)
nombre
descripcion
precio
stock
url_imagen
id_categoria (FK) -el tipo de dato es la entidad completa-


Relación:


N a N con Orden a través de DetalleCompra
N a 1 con Categoria


CATEGORIA
id_categoria (PK)
nombre


Relacion:
1 a N con Productos


ORDEN
---------
id_orden (PK)
id_usuario (FK)
fecha
total
detalle


Relación:


1 a N con DetalleCompra


N a 1 con Usuario




DETALLE_COMPRA
---------
id_detalle (PK)
orden (FK)
producto
precio_unitario


1 a 1 con Orden de compra.
muchos a muchos con productos.
