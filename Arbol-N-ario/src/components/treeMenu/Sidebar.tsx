import Node from "../../tools/Node";
import "./Sidebar.css";

type Props = {
  node: Node;
  onSeleccionar: (node: Node) => void;
};

function Sidebar({ node, onSeleccionar }: Props) {
  return (
    <ul className="sidebar">
      {node.children.map((child) => (
        <li key={child.value.link} className="sidebar-item">
          {child.esHoja() ? (
            <button
              className="sidebar-link"
              onClick={() => onSeleccionar(child)}
            >
              {child.value.title}
            </button>
          ) : (
            <>
              <div className="sidebar-title">{child.value.title}</div>
              <Sidebar node={child} onSeleccionar={onSeleccionar} />
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default Sidebar;