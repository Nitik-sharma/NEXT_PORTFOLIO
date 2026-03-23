

import Hero from "../components/Hero";
import ResearchPhilosophy from '../components/ResearchPhilosophy'
import Highlights from "../components/Highlights";
import MathIdentity from "../components/MathIdentity";
import Footer from "../components/Footer";

export default async function Home() {

 

  return (
    <main>
      
      <Hero />
      <ResearchPhilosophy />
      <Highlights />
      <MathIdentity />
      <Footer/>
     
    </main>
  );
}
