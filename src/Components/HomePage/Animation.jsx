'use client';
import React from 'react';
import Image from 'next/image';
import styles from './Animation.module.scss';
import { IoFlash } from "react-icons/io5";
import Button from '../Button/Button';
import animation from '../../assets/image/animation.png'
import homegif from '../../assets/image/homegif.gif'

function Animation() {
  return (
    <div className={styles.container}>
      <div className={styles.sectionOne}>
        <div className={styles.toptag}>
           <IoFlash />
   For Companies
        </div>
        <h2>
          Hire Your Ideal <span>Developers</span>
        </h2>
      </div>

      <div className={styles.sectionTwo}>
        <div className={styles.imageWrapper}>
          {/* <Image
            src="https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF_Main%20Section%20Home%20Page.gif?alt=media&token=37fd4346-0733-44e0-a10b-28a545dc0147"
            alt="Client 4"
            fill
            className={styles.animation}
          />
        </div> */}
           <Image
         src={animation}
         alt="Client 4"
        fill
        className={styles.herobox1}
        />
        </div>
      </div>

      <div className={styles.sectionThree}>
        <p>
          Experience the future of hiring with AcrossTek™, connecting you to the
          world's best developers instantly.
        </p>
        <div className={styles.tags}>
          <div className={styles.tag}>No Job Posting</div>
          <div className={styles.tag}>Fully Remote</div>
        </div>
        <div className={styles.button}>
          <Button
            text={"Start Hiring"}
            width={12}
            height={3.5}
            mx={2}
            onClick={() => router.push("/adaptive-hiring")}
          />
        </div>

      </div>
      <div className={styles.mobile}>
         <p>
          Experience the future of hiring with AcrossTek™, connecting you to the
          world's best developers instantly.
        </p>
        <div className={styles.button}>
          <Button
            text={"Start Hiring"}
            width={12}
            height={3.5}
            mx={2}
            onClick={() => router.push("/adaptive-hiring")}
          />
        </div>
      </div>
    </div>
  );
}

export default Animation;
