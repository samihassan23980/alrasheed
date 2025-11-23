import Image from "next/image";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";
import Header from "./components/header";
import FeatureProductlider from "./components/slider";

export default  function Home() {
  return <main>
    <Announcement/>
    <NavBar/>
    <Header/>
    <FeatureProductlider/>
  </main>
  }
