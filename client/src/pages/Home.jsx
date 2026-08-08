import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Background from "../components/Background/Background";
import Features from "../components/Features/Features";

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <>
      <Background />
      <Navbar />
      <Hero />
      <Features />
    </>
  );
}

export default Home;