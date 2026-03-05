import { Estudiante } from '../types';

interface Props {
  students: Estudiante[];
  onDelete: (id: number) => void;
}

export const StudentList = ({ students, onDelete }: Props) => {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Lista de la Clase (Linked List Nodes)</h3>
      {students.length === 0 ? <p>No hay alumnos registrados.</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {students.map((student, index) => (
            <li key={student.id} style={{ 
              border: '1px solid #ccc', 
              margin: '10px 0', 
              padding: '10px',
              borderRadius: '8px' 
            }}>
              <strong>{student.nombre}</strong> (Cod: {student.codigo}) - {student.edad} años
              <br />
              <small style={{ color: '#666' }}>
                Nodo actual: {student.id} ➔ Siguiente: {student.siguiente ?? 'NULL'}
              </small>
              <button 
                onClick={() => onDelete(student.id)}
                style={{ marginLeft: '15px', backgroundColor: '#ff4d4d', color: 'white' }}
              >
                Eliminar Nodo
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};