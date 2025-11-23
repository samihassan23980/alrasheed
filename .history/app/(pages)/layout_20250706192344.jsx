import Footer from "../components/footer";
import Header from "../components/header";

export default function Layout({ children }) {
  return (
    <main>
        <A
      <Header />
      {children}
      <Footer />
    </main>
  );
}