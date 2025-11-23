import Announcement from "../components/Announcementbar";
import Footer from "../components/footer";
import Header from "../components/header";
import NavBar from "../components/navbar";

export default function Layout({ children }) {
  return (
    <main>
        <Announcement/>
        <NavBar/>
      <Header />
      {children}
      <Footer />
    </main>
  );
}