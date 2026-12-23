import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodoStatus,
} from './api';
import type { Todo } from './types';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('');
  const [filtro, setFiltro] = useState<'todas' | 'pendientes' | 'realizadas'>(
    'todas'
  );
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  async function cargarTodos() {
    try {
      setCargando(true);
      setError('');
      const datos = await getTodos();
      setTodos(datos);
    } catch {
      setError('No se pudieron cargar las tareas.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarTodos();
  }, []);

  async function manejarEnvio(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nombre.trim() || !categoria.trim()) {
      setError('El nombre y la categoría son obligatorios.');
      return;
    }

    try {
      setGuardando(true);
      setError('');

      const nuevaTarea = await createTodo({
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        categoria: categoria.trim(),
      });

      setTodos((actuales) => [nuevaTarea, ...actuales]);
      setNombre('');
      setDescripcion('');
      setCategoria('');
    } catch {
      setError('No se pudo crear la tarea.');
    } finally {
      setGuardando(false);
    }
  }

  async function cambiarEstado(todo: Todo) {
    try {
      const actualizada = await updateTodoStatus(todo.id, !todo.realizada);

      setTodos((actuales) =>
        actuales.map((item) => (item.id === todo.id ? actualizada : item))
      );
    } catch {
      setError('No se pudo actualizar la tarea.');
    }
  }

  async function eliminarTodo(id: number) {
  const confirmar = window.confirm(
    '¿Estás seguro de que querés eliminar esta tarea?'
  );

  if (!confirmar) return;

  try {
    await deleteTodo(id);
    setTodos((actuales) => actuales.filter((todo) => todo.id !== id));
  } catch {
    setError('No se pudo eliminar la tarea.');
  }
}


  const todosFiltrados = useMemo(() => {
    if (filtro === 'pendientes') {
      return todos.filter((todo) => !todo.realizada);
    }

    if (filtro === 'realizadas') {
      return todos.filter((todo) => todo.realizada);
    }

    return todos;
  }, [todos, filtro]);

  const pendientes = todos.filter((todo) => !todo.realizada).length;
  const realizadas = todos.filter((todo) => todo.realizada).length;


  return (
    <main className="app">
      <section className="contenedor">
        <header className="encabezado">
          <div>
            <p className="etiqueta">ORGANIZACIÓN PERSONAL</p>
            <h1>Mis tareas</h1>
            <p className="subtitulo">
              Tené el control de tus actividades diarias.
            </p>
          </div>

             <div className="contadores">
               <div className="contador">
               <strong>{pendientes}</strong>
               <span>pendientes</span>
             </div>

             <div className="contador contador-realizadas">
                <strong>{realizadas}</strong>
                <span>realizadas</span>
             </div>
           </div>

        </header>

        <form className="formulario" onSubmit={manejarEnvio}>
          <input
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeholder="¿Qué necesitás hacer?"
          />

          <textarea
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            placeholder="Descripción opcional"
            rows={3}
          />

          <div className="fila-formulario">
            <input
              value={categoria}
              onChange={(event) => setCategoria(event.target.value)}
              placeholder="Categoría"
            />

            <button type="submit" disabled={guardando}>
             <span>＋</span>
             {guardando ? 'Guardando...' : 'Agregar tarea'}
            </button>
          </div>
        </form>

        {error && <div className="mensaje-error">{error}</div>}

        <nav className="filtros">
          <button
            className={filtro === 'todas' ? 'activo' : ''}
            onClick={() => setFiltro('todas')}
          >
            Todas
          </button>
          <button
            className={filtro === 'pendientes' ? 'activo' : ''}
            onClick={() => setFiltro('pendientes')}
          >
            Pendientes
          </button>
          <button
            className={filtro === 'realizadas' ? 'activo' : ''}
            onClick={() => setFiltro('realizadas')}
          >
            Realizadas
          </button>
        </nav>

        <section className="lista">
          {cargando ? (
            <p className="estado">Cargando tareas...</p>
          ) : todosFiltrados.length === 0 ? (
            <p className="estado">No hay tareas para mostrar.</p>
          ) : (
            todosFiltrados.map((todo) => (
              <article className={`tarea ${todo.realizada ? 'completada' : ''}`} key={todo.id}>
                <button
                  className="check"
                  onClick={() => cambiarEstado(todo)}
                  title="Cambiar estado"
                >
                 {todo.realizada && <span>✓</span>}
                </button>

                <div className="contenido-tarea">
                  <div className="titulo-tarea">
                    <h2>{todo.nombre}</h2>
                    <span>{todo.categoria}</span>
                  </div>

                  {todo.descripcion && <p>{todo.descripcion}</p>}
                </div>

                <button
                  className="eliminar"
                  onClick={() => eliminarTodo(todo.id)}
                  title="Eliminar tarea"
                >
                 <span>🗑</span>
                </button>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  );
}

export default App;

