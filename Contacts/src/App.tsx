import { useState, useEffect } from 'react';
import { ContactForm } from './Componentes/Formulario';
import { ContactList } from './Componentes/Lista';
import { Loader } from './Componentes/Loader';

interface Contact {
  id: number;
  name: string;
  phone: string;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  // useEffect: Se ejecuta al montar el componente (Simula carga de API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setContacts([
        { id: 1, name: 'Juan Perez', phone: '555-0123' },
        { id: 2, name: 'Maria Garcia', phone: '555-0456' }
      ]);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer); // Cleanup
  }, []);

  // Agregar: Usamos el Spread Operator para no mutar el arreglo
  const addContact = (name: string, phone: string) => {
    const newContact = { id: Date.now(), name, phone };
    setContacts(prev => [...prev, newContact]);
  };

  // Borrar: Usamos filter para crear un nuevo arreglo sin el ID seleccionado
  const deleteContact = (id: number) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1>Agenda de Contactos</h1>
      <hr />
      
      {loading ? (
        <Loader />
      ) : (
        <>
          <ContactForm onAddContact={addContact} />
          <ContactList contacts={contacts} onDelete={deleteContact} />
        </>
      )}
    </div>
  );
}

export default App;
