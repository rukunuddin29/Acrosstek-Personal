"use client";

import React from "react";
import styles from "../../app/Home.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Home20 } from "@/assets/image";
import Button from "../Button/Button";
import { HomeData } from "@/PageData/HomeData";

function Row11() {
  const router = useRouter();
  const language = "English"; // corrected this — it shouldn’t be destructured

  return (
    <div className={styles.Row11}>
      <div className={styles.Left}>
        <Image
          src={Home20}
          alt="Way of Work"
          title="Way of Work"
          loading="lazy"
          // width={600}
          // height={400}
          className={styles.Image}
        />
      </div>

      <div className={styles.Right}>
        <h2>
          {HomeData?.Row10[language]?.h2[0]}
          <span>{HomeData?.Row10[language]?.h2[1]}</span>
          {HomeData?.Row10[language]?.h2[2]}
        </h2>

        <p>{HomeData?.Row10[language]?.Content1}</p>

        <div className={styles.Line1}>
          <div className={styles.Col}>
            <h3>{HomeData?.Row10[language]?.Content2[0]}</h3>
            <p>{HomeData?.Row10[language]?.Content2[1]}</p>
          </div>
          <div className={styles.Line}></div>
          <div className={styles.Col}>
            <h3>{HomeData?.Row10[language]?.Content3[0]}</h3>
            <p>{HomeData?.Row10[language]?.Content3[1]}</p>
          </div>
        </div>

        <div className={styles.Buttons}>
          <Button
            text={HomeData?.Row10[language]?.Btns[0]}
            width={17.6125}
            height={3.725}
            mx={2}
            onClick={() => router.push("/adaptive-hiring")}
          />
          <Button
            text={HomeData?.Row10[language]?.Btns[1]}
            width={18.6125}
            height={3.725}
            mx={2}
            inverse
            onClick={() => router.push("/flexible-engagement-model")}
          />
        </div>
      </div>
    </div>
  );
}

export default Row11;
