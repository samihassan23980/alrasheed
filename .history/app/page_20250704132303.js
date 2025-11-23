import Image from "next/image";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";
import Header from "./components/header";

export default function Home() {
  return <main>
    <Announcement/>
    <NavBar/>
    <Header/>
    <FeatureProductlider/>
  </main>
  }
