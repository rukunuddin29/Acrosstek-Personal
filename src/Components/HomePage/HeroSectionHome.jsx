'use client';
import React from 'react';
import Image from 'next/image';
import HomeHero from '../../assets/image/HomeHero.png';
import styles from './HeroSectionHome.module.scss';
import HomeHero1 from '../../assets/image/HomeHero4.png'
import HomeHero2 from '../../assets/image/HomeHero4.png'
import HomeHero3 from '../../assets/image/HomeHero4.png'
import HomeHero4 from '../../assets/image/HomeHero4.png'
import border2 from '../../assets/image/border2.png'
import arrowleft from '../../assets/image/linkleft.png'
import arrowright from '../../assets/image/linkright.png'
import { MdLock } from "react-icons/md";
import herobox1 from '../../assets/image/herobox1.png'
import herobox2 from '../../assets/image/herobox2.png'
import herobox3 from '../../assets/image/herobox3.png'
import herobox4 from '../../assets/image/herobox4.png'
import herobox5 from '../../assets/image/herobox5.png'
import img2 from '../../assets/image/img2.png'
import img3 from '../../assets/image/img3.png'
import img4 from '../../assets/image/img4.png'
import img5 from '../../assets/image/img5.png'
import img6 from '../../assets/image/img6.png'
import { FaBalanceScale } from "react-icons/fa";
import { LuBrainCircuit } from "react-icons/lu";



function HeroSectionHome() {
  return (
    <section className={styles.heroSection}>
          
<div>
      <div className={styles.content}>
      <div className={styles.image}>
      <div className={styles.collection}>
        <div className={styles.imageGroup}>
          <Image
            src={img3}
            alt="Client 1"
            width={40}
            height={40}
            className={styles.clientImg}
          />
          <Image
            src={img4}
            alt="Client 2"
            width={40}
            height={40}
            className={styles.clientImg}
          />
          <Image
            src={img5}
            alt="Client 3"
            width={40}
            height={40}
            className={styles.clientImg}
          />
          <Image
            src={img6}
            alt="Client 4"
            width={40}
            height={40}
            className={styles.clientImg}
          />
        </div>
      </div>
      <p className={styles.client}>Over 100+ Clients</p>
    </div>
    
      <div className={styles.overlay}>
        <h1>Power Your Global Workforce With </h1>
        <h1 className={styles.head}>AI-Driven Precision</h1>
        <Image
         src={border2}
         alt="Client 4"
        fill
        className={styles.borderImg}
        />
      </div>

       <div className={styles.middle}>
        <p>Fully vetted engineers. Fully complaint. Globally connected</p>
    </div>


     <div className={styles.tags}>
        <div className={styles.tag}>
            <LuBrainCircuit />
            <p>Smart</p>
        </div>
        <div className={styles.tag}>
            <MdLock />

            <p>Secure</p>
        </div>
        <div className={styles.tag}>
            <FaBalanceScale />

            <p>Scalable</p>
        </div>
    </div>

<div className={styles.arrowsWrapper}>
  <Image src={arrowleft} alt="left arrow" className={styles.arrow2} />
  
  <div className={styles.button}>
    <div className={styles.innerButton}>
      Start Hiring Smarter
    </div>
    <div className={styles.shadow}>
          
    </div>
  </div>
  

  <Image src={arrowright} alt="right arrow" className={styles.arrow1} />
  
</div>


<div className={styles.cornerWrapper}>
  <div className={styles.rightSide}>
         <div className={styles.shadow1}>
             <div className={styles.box1}>
           <Image
         src={herobox1}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
          </div>
         </div>
         <div className={styles.shadow}>
             <div className={styles.box2}>
             <Image
         src={herobox2}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
          </div>
         </div>
         <div className={styles.shadow1}>
             <div className={styles.box3}>
             <Image
         src={herobox3}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
          </div>
         </div>
        </div>
  <div className={styles.cornerBoxRight}>
    <div className={styles.leftSide}>
         <div className={styles.shadow4}>
             <div className={styles.box4}>
            <Image
         src={herobox4}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
          </div>
         </div>
         <div className={styles.shadow5}>
             <div className={styles.box5}>
            <Image
         src={herobox5}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
          </div>
         </div>
         </div>
  </div>
</div>


 </div>

<div className={styles.heroimg}>
  <Image
            src={HomeHero4}
            alt="Client 4"
            width={80}
            height={80}
            className={styles.img1}
          />
         
</div>
<div className={styles.heroimg2}>
   <Image
            src={img2}
            alt="Client 4"
            width={80}
            height={80}
            className={styles.img2}
          />
</div>

   {/* <div className={styles.rightSide}>
         <div className={styles.shadow1}>
             <div className={styles.box1}>
            box1
          </div>
         </div>
         <div className={styles.shadow}>
             <div className={styles.box2}>
            box2
          </div>
         </div>
         <div className={styles.shadow1}>
             <div className={styles.box3}>
            box3
          </div>
         </div>
        </div> */}


</div>
  
      {/* <Image
        src={HomeHero}
        alt="Hero Background"
        fill
        priority
        quality={100}
        className={styles.heroImage}
      /> */}
    </section>
  );
}

export default HeroSectionHome;
