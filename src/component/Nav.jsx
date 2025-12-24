export function Nav({ setPage }) {
  return (
    <nav>
      <button onClick={() => setPage("home")}>Accueil</button>
      <button onClick={() => setPage("contact")}>Contact</button>
    </nav>
  );
}
