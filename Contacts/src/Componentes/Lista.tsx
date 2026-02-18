interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface Props {
  contacts: Contact[];
  onDelete: (id: number) => void;
}

export const ContactList = ({ contacts, onDelete }: Props) => {
  return (
    <ul>
      {contacts.map((c) => (
        <li key={c.id} style={{ marginBottom: '10px' }}>
          <strong>{c.name}</strong> - {c.phone}
          <button 
            onClick={() => onDelete(c.id)} 
            style={{ marginLeft: '10px', color: 'red' }}
          >
            Borrar
          </button>
        </li>
      ))}
    </ul>
  );
};