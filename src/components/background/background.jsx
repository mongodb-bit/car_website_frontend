import React from 'react';
import "./background.css";
import vedio1   from '../../assets/video1.mp4'
import img1 from '../../assets/image1.png';
import img2 from '../../assets/image2.png';
import img3 from '../../assets/image3.png';


const Background = ({vedioState,heroCount}) => {

  if(vedioState){
    return(
    <video className='Background' autoPlay loop muted>
      <source src={vedio1} type='video/mp4' />
    </video>
    )
  }else if(heroCount==0){
    return(
      <img src={img1} className='Background' alt="" />
    )
  }else if(heroCount==1){
    return(
      <img src={img2}  className='Background'  alt="" />
    )
  }else if(heroCount==2){
    return(
      <img src={img3} className='Background' alt="" />
    )
  }

}

export default Background
