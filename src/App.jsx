import React, { useState } from 'react'
import Background from './components/background/background.jsx'
import Navbar from './components/navbar/navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import { use } from 'react';
const App = () => {

    
  let heroData =[
    {Text1:"Life is too short for traffic" ,Text2:" And to drive a boring car."},
    {Text1:"Car is like a mother-in-law" ,Text2:"If you let it, it will rule your life."},
    {Text1:"If everything seems under control" ,Text2:"You're just not going fast enough."}
  ]
  const [heroCount,setHeroCount]=useState(2);
  const [vedioState,setVedioState]=useState(false);

  return (
    <div>
      <Background  heroCount={heroCount}  vedioState={vedioState}  />
      <Navbar/>
      <Hero
       herodata={heroData[heroCount]}
       vedioState={vedioState}
       heroCount={heroCount}
       setHeroCount={setHeroCount}
       setVedioState={setVedioState} />

    </div>
  )
}

export default App
