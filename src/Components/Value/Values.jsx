"use client";

import React from "react";
import Image from "next/image";
import { ValuesA, ValuesC, ValuesE, ValuesR, ValuesS } from "../../assets/image";
import AcrossTechBg from "../../assets/svg/AcrossTechBg.svg";
import ValueBg from "../../assets/svg/ValueBg.svg";
import Button from "../Button/Button";
import { HomeData } from "@/PageData/HomeData";
import styles from "./Values.module.scss";

const Values = () => {
  const language = "English"; // or from Redux

  return (
    <div className={styles.Row10}>
      <div className={styles.Bg1}>
        <Image src={ValueBg} alt="Value background" className={styles.SvgBg} />
      </div>

      <div className={styles.Content}>
        <div className={styles.Logo}>
          <Image src={AcrossTechBg} alt="AcrossTech background" className={styles.logoimage} />
        </div>

        <h2 className={styles.HideInMobile}>
          {HomeData?.Row9[language]?.h2[0]}
          <span>{HomeData?.Row9[language]?.h2[1]}</span>
          {HomeData?.Row9[language]?.h2[2]}
        </h2>

        <p className={styles.Para}>{HomeData?.Row9[language]?.p}</p>

        <div className={styles.InnovateRow}>
          <p>
            Ready to <span>innovate</span> and drive an impact
          </p>
          <Button text="Partner With Us" width={17.625} height={4.3125} mx={1} />
        </div>

        <div className={styles.Columns}>
          {[ValuesS, ValuesC, ValuesA, ValuesR, ValuesE].map((val, i) => (
            <div className={styles.Col} key={i}>
              <div className={styles.Box}></div>
              <div className={styles.Letter}>
                <Image src={val} alt={`Value ${i}`} loading="lazy" />
              </div>
              <div className={styles.Box}>
                <div className={styles.Bg}></div>
                <h5>{HomeData?.Row9[language]?.[`Content${i + 1}`]?.[0]}</h5>
                <p>{HomeData?.Row9[language]?.[`Content${i + 1}`]?.[1]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Values;
