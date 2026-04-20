import NaryTree from "../tools/NaryTree";
import Node from "../tools/Node";

export function createMockData() {
  const raiz = new Node({
    title: "Root",
    link: "/",
  });

  const profile = new Node({
    title: "Profile",
    link: "/profile",
  });

  const messages = new Node({
    title: "Messages",
    link: "/messages",
  });

  const settings = new Node({
    title: "Settings",
    link: "/settings",
  });

  const account = new Node({
    title: "Account",
    link: "/settings/account",
  });

  const notification = new Node({
    title: "Notification",
    link: "/settings/notification",
  });

  const help = new Node({
    title: "Help",
    link: "/help",
  });

  const submitTicket = new Node({
    title: "Submit a Ticket",
    link: "/help/ticket",
  });

  settings.agregarHijo(account);
  settings.agregarHijo(notification);

  help.agregarHijo(submitTicket);

  raiz.agregarHijo(profile);
  raiz.agregarHijo(messages);
  raiz.agregarHijo(settings);
  raiz.agregarHijo(help);

  return new NaryTree(raiz);
}