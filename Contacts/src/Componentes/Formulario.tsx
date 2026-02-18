import { useState } from 'react';

interface Props {
  onAddContact: (name: string, phone: string) => void;
}

export const ContactForm = ({ onAddContact }: Props) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      onAddContact(name, phone);
      setName('');
      setPhone('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input 
        placeholder="Nombre" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        placeholder="Teléfono" 
        value={phone} 
        onChange={(e) => setPhone(e.target.value)} 
      />
      <button type="submit">Agregar Contacto</button>
    </form>
  );
};