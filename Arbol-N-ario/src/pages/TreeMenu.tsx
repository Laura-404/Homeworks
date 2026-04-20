import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/treeMenu/Sidebar";
import { createMockData } from "../data/mockDataNTree";
import TreeMenuEndpoint from "./TreeMenuEndpoint";
import Node from "../tools/Node";

function TreeMenu() {
  const tree = createMockData();
  const [nodoSeleccionado, setNodoSeleccionado] = useState<Node | null>(null);

  return (
    <>
      <header>
        <Navbar title={"Menú de Árbol"} />
      </header>

      <div className="tree-menu-layout">
        <aside className="tree-menu-sidebar">
          {tree.root && (
            <Sidebar node={tree.root} onSeleccionar={setNodoSeleccionado} />
          )}
        </aside>

        <main className="tree-menu-content">
          <TreeMenuEndpoint nodoSeleccionado={nodoSeleccionado} />
        </main>
      </div>
    </>
  );
}

export default TreeMenu;