import Image from "next/image";
import Values from "@/Components/Value/Values";
import Testimonial from "@/Components/Testimonial/Testimonial";
import styles from './Home.module.scss'
import Row7 from "@/Components/HomePage/Row7";
import Row5a from "@/Components/HomePage/Row5a";
import Row11 from "@/Components/HomePage/Row11";
import Row4 from "@/Components/HomePage/Row4";
import HeroSectionHome from "@/Components/HomePage/HeroSectionHome";
import Animation from "@/Components/HomePage/Animation";
import Galaxy from "@/Components/HomePage/Galaxy";
import Tabs from "@/Components/HomePage/Tabs";
import Row2 from "@/Components/HomePage/Row2";
import Career from "@/Components/HomePage/Career";
import Row8 from "@/Components/HomePage/Row8";
import Partners from "@/Components/HomePage/Partners";

export default function Home() {
  return (
         <div className={styles.HomeWrapper}>
    <HeroSectionHome/>

    <Animation/>
    <Partners/>
    <Tabs/>
    <Galaxy/>
   
    <Row2/>
    <Career/>
     <Row8/>
    <Row4/>
    <Row11/>
    <Row5a/>
    <Row7/>
    <Values/>
     <div className={styles.Row9}>
          <Testimonial />
        </div>
   </div>
  );
}
