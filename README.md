# Backend TODO API

## URL Base


## Endpoints

### GET /todos

Obtener la lista de todas las tareas.

- Respuesta:
```json
[
  {
    "id": 1,
    "nombre": "Ejemplo",
    "descripcion": "Descripción ejemplo",
    "categoria": "Trabajo",
    "realizada": false,
    "fechaCreacion": "2026-12-22T12:00:00.000Z",
    "fechaRealizacion": null
  }
]

POST /todos
Crear una nueva tarea.

Body (JSON):

{
  "nombre": "Nombre de la tarea",
  "descripcion": "Detalle opcional",
  "categoria": "Categoría de la tarea"
}

Respuesta: retorna el objeto creado con su id y fechas.
PUT /todos/:id
Actualizar el estado de realización de una tarea.

Parámetros:
id (número) - id de la tarea a actualizar.

Body (JSON):

{
  "realizada": true
}


Respuesta: retorna la tarea actualizada.
DELETE /todos/:id
Eliminar una tarea.

Parámetros:
id (número) - id de la tarea a eliminar.

Respuesta:
Código HTTP 204 No Content.

Notas
Las fechas se guardan en formato ISO 8601.
La fecha de realización solo está definida si la tarea está marcada como realizada.