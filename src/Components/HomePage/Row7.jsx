"use client";
import React from "react";
import styles from "../../app/Home.module.scss";
import { HomeData } from "@/PageData/HomeData";
import Button from "../Button/Button";
import { useRouter } from "next/navigation";

function Row7() {
  const router = useRouter();
  const language = "English"; // define or get dynamically

  return (
    <div className={styles.Row7}>
      <h2>
        {HomeData?.Row7[language]?.h2[0]}
        <span>{HomeData?.Row7[language]?.h2[1]}</span>
        {HomeData?.Row7[language]?.h2[2]}
      </h2>

      <div className={styles.shadow}>
        <div className={styles.ContentSectionWrapper1}>
        <div className={styles.rr}></div>
        <div className={styles.Box}>
          <div className={styles.BoxWrapper}>
            <div className={styles.BoxInner}>
              <h3>{HomeData?.Row7[language]?.Content1[0]}</h3>
            </div>
          </div>
        </div>
      </div>
      </div>

      <div className={styles.ContentSectionWrapper2}>
        <p>{HomeData?.Row7[language]?.BtnDetails}</p>
        <Button
          text={HomeData?.Row7[language]?.Btn}
          width={14.3125}
          height={4.3125}
          mx={5}
          onClick={() => router.push("/hire-developer")}
        />
      </div>
    </div>
  );
}

export default Row7;
