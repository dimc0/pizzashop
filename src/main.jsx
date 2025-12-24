import { createRoot } from "react-dom/client";
import "./index.css";
import { useState } from "react";
import { ListePizza } from "./component/Listepizza";
import { Nav } from "./component/nav";
import { Contact } from "./component/Contact";

function App() {
  const [page, setPage] = useState("home");

  let content;

  if (page === "home") {
    content = <ListePizza />;
  } else if (page === "contact") {
    content = <Contact />;
  }

  return (
    <>
      <Nav setPage={setPage} />
      {content}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
