import React from "react";
import Homegym from "../../react-app/src/Homegym";
import Navgym from "../../react-app/src/Navgym";
import Aboutgym from "../../react-app/src/Aboutgym";
import Gallarygym from "../../react-app/src/Gallarygym";
import Contactgym from "../../react-app/src/Contactgym";


function App() {
  return (
    <div>
      <Homegym />
    <Aboutgym />
     <Gallarygym />
       <Contactgym />
          
        <Navgym />
            <section id="home" style={{ height: "100vh" }}></section>
      <section id="about" style={{ height: "100vh" }}></section>
      <section id="gallery" style={{ height: "100vh" }}></section>
      <section id="blog" style={{ height: "100vh" }}></section>
      <section id="contact" style={{ height: "100vh" }}></section>
        </div>
  );
    
}
export default App;