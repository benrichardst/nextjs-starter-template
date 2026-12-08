export default function Layout({ children }) {
  return (
    <>
      <header><nav>My Site</nav></header>
      <main>{children}</main>
      <footer>© 2024</footer>
    </>
  );
}
