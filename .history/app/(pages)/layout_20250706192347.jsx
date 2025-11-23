import Footer from "../components/footer";
import Header from "../components/header";

export default function Layout({ children }) {
  return (
    <main>
        <Ann
      <Header />
      {children}
      <Footer />
    </main>
  );
}