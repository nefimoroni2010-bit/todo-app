export interface Todo {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  realizada: boolean;
  fechaCreacion: string;
  fechaRealizacion: string | null;
}

export interface CreateTodoData {
  nombre: string;
  descripcion: string;
  categoria: string;
}
