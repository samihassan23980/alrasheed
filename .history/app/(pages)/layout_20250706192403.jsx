import Announcement from "../components/Announcementbar";
import Footer from "../components/footer";
import Header from "../components/header";

export default function Layout({ children }) {
  return (
    <main>
        <Announcement/>
        <Nav
      <Header />
      {children}
      <Footer />
    </main>
  );
}