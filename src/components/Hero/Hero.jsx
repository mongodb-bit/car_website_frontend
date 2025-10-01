import React from 'react'
import arrow from '../../assets/arrow_btn.png'
import './Hero.css'
import play_icon from '../../assets/play_icon.png'
import pause_icon from '../../assets/pause_icon.png'
const Hero = ( {herodata,vedioState,heroCount,setHeroCount,setVedioState}) => {
  return (
    <div className='hero'>
      <div className='hero_text'>
        <p>{herodata.Text1}</p>
        <p>{herodata.Text2}</p>
      </div>
      <div className='explore'>
        <p>your chouse hkfjksdhoshooisd</p>
        <img src={arrow} alt="" />
      </div>
      <div className='h'>
      <div className='hero_dot'>
        <li onClick={()=>setHeroCount(0)} className={heroCount==0 ? "orange_dot" : "dot"}></li>
        <li onClick={()=>setHeroCount(1)} className={heroCount==1 ? "orange_dot" : "dot"}></li>
        <li onClick={()=>setHeroCount(2)} className={heroCount==2 ? "orange_dot" : "dot"}></li>
      </div>
      <div className='hero_play'>
         <img  onClick={()=>setVedioState(!vedioState)}  src={ vedioState?    pause_icon : play_icon } alt="" />
      </div>
      </div>
    </div>
  )
}

export default Hero
