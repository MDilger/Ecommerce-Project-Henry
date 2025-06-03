USUARIO
---------
id_usuario (PK)
nombre
apellido
email
contraseña_hash
rol

PRODUCTO
---------
id_producto (PK)
nombre
descripcion
precio
stock
url_imagen

ORDEN
---------
id_orden (PK)
id_usuario (FK)
fecha
total

DETALLE_COMPRA
---------
id_detalle (PK)
id_orden (FK)
id_producto (FK)
precio_unitario
