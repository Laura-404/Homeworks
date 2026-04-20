type Props = {
  title: string;
};

function Navbar({ title }: Props) {
  return (
    <nav className="navbar">
      <h1>{title}</h1>
    </nav>
  );
}

export default Navbar;