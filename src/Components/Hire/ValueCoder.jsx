"use client";

import React from "react";
import Image from "next/image";
import styles from "../../app/hire-reactjs-developer/Styles.module.scss";
import { HireTemp, Row12_a, Row12_b, Row12_c, Row12_d } from "../../assets/image";
import { hire } from "../../PageData/hireData";

function ValueCoder() {
  const dev = "react";
  const language = "English";

  return (
    <div className={styles.Row12}>
      <div className={styles.Left}>
        <h2>
          {hire[dev].row12_h2[0]}
          <span>{hire[dev].row12_h2[1]}</span>&nbsp;
          {hire[dev].row12_h2[2]}
        </h2>
        <Image src={HireTemp} alt="" loading="lazy" title=" " />
      </div>

      <div className={styles.Right}>
        <div className={styles.Contents}>
          <h2>
            {hire[dev].row12_h2[0]}
            <span>{hire[dev].row12_h2[1]}</span>&nbsp;
            {hire[dev].row12_h2[2]}
          </h2>
          <p>{hire[dev].Row12_p}</p>

          <div className={styles.Steps}>
            <div className={styles.Line}>
              <Image
                src={Row12_a}
                alt=" "
                title=" "
                loading="lazy"
              />
              <div className={styles.Col}>
                <h3>Step 1</h3>
                <p>{hire[dev].Row12_steps[0]}</p>
              </div>
            </div>

            <div className={styles.Line}>
              <Image
                src={Row12_c}
                alt=" "
                title=" "
                loading="lazy"
              />
              <div className={styles.Col}>
                <h3>Step 2</h3>
                <p>{hire[dev].Row12_steps[2]}</p>
              </div>
            </div>

            <div className={styles.Line}>
              <Image
                src={Row12_b}
                alt=" "
                title=" "
                loading="lazy"
              />
              <div className={styles.Col}>
                <h3>Step 3</h3>
                <p>{hire[dev].Row12_steps[1]}</p>
              </div>
            </div>

            <div className={styles.Line}>
              <Image
                src={Row12_d}
                alt=" "
                title=" "
                loading="lazy"
              />
              <div className={styles.Col}>
                <h3>Step 4</h3>
                <p>{hire[dev].Row12_steps[3]}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ValueCoder;
