import Announcement from "../components/Announcementbar";
import Footer from "../components/footer";
import Header from "../components/header";

export default function Layout({ children }) {
  return (
    <main>
        <Announcement/>
        <N
      <Header />
      {children}
      <Footer />
    </main>
  );
}