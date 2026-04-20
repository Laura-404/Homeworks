import Node from "../tools/Node";

type Props = {
  nodoSeleccionado: Node | null;
};

function TreeMenuEndpoint({ nodoSeleccionado }: Props) {
  if (!nodoSeleccionado) {
    return (
      <div className="endpoint">
        <h2>Bienvenido</h2>
        <p>Selecciona una opción del menú para ver su contenido.</p>
      </div>
    );
  }

  if (nodoSeleccionado.value.link === "/profile") {
    return (
      <div className="endpoint">
        <h2>Profile</h2>
        <p>Esta es la vista de Profile.</p>
      </div>
    );
  }

  if (nodoSeleccionado.value.link === "/messages") {
    return (
      <div className="endpoint">
        <h2>Messages</h2>
        <p>Esta es la vista de Messages.</p>
      </div>
    );
  }

  if (nodoSeleccionado.value.link === "/settings/account") {
    return (
      <div className="endpoint">
        <h2>Account</h2>
        <p>Esta es la vista de Account dentro de Settings.</p>
      </div>
    );
  }

  if (nodoSeleccionado.value.link === "/settings/notification") {
    return (
      <div className="endpoint">
        <h2>Notification</h2>
        <p>Esta es la vista de Notification dentro de Settings.</p>
      </div>
    );
  }

  if (nodoSeleccionado.value.link === "/help/ticket") {
    return (
      <div className="endpoint">
        <h2>Submit a Ticket</h2>
        <p>Esta es la vista para enviar un ticket dentro de Help.</p>
      </div>
    );
  }

  return (
    <div className="endpoint">
      <h2>{nodoSeleccionado.value.title}</h2>
      <p>No hay contenido definido para esta opción.</p>
    </div>
  );
}

export default TreeMenuEndpoint;