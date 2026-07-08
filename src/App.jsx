import { useState } from "react";
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar";
import MainBox from "./components/MainBox";

function Home() {
  const [toggle, setToggle] = useState(false);

  return (
    <>
      <Navbar toggle={toggle} setToggle={setToggle} />
      <Sidebar toggle={toggle} />
      <MainBox />
    </>
  );
}

export default Home;