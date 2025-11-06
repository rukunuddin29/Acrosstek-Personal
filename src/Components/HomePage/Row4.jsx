'use client';
import React from 'react';
import Image from 'next/image';
import { Home3, Row4a, Row4Avatar, Row4b, Row4c, Row4d, Row4e, Row4f, Row4g } from '@/assets/image';
import { HomeData } from '@/PageData/HomeData';
import styles from '../../app/Home.module.scss';

function Row4({ language = 'English' }) {
  return (
    <div className={styles.Row4}>
      <h2>
        {HomeData?.Row4[language]?.h2[0]} {HomeData?.Row4[language]?.h2[1]}
        <span> {HomeData?.Row4[language]?.h2[2]}</span>
      </h2>

      <div className={styles.ContentWrapper}>
        <div className={styles.TopWrapper}>
          <div className={styles.TopWrapperLeft}>
            <div className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <Image
                  src={Row4a}
                  alt="Growth in your business"
                  title="Growth in your business"
                  loading="lazy"
                  className={styles.Image}
                />
                <div>
                  <h3>{HomeData?.Row4[language]?.Content1[0]}</h3>
                  <p>{HomeData?.Row4[language]?.Content1[1]}</p>
                </div>
              </div>
            </div>

            <div className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <Image src={Row4b} alt="row4b" title=" " loading="lazy" className={styles.Image} />
                <div>
                  <h3>{HomeData?.Row4[language]?.Content2[0]}</h3>
                  <p>{HomeData?.Row4[language]?.Content2[1]}</p>
                </div>
              </div>
            </div>

            <div className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <Image src={Row4c} alt="Home11" title=" " loading="lazy" className={styles.Image} />
                <div>
                  <h3>{HomeData?.Row4[language]?.Content3[0]}</h3>
                  <p>{HomeData?.Row4[language]?.Content3[1]}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.TopWrapperRight}>
            <div className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <Image src={Row4Avatar} alt="Home14" title=" " loading="lazy" className={styles.Image} />
                <div className={styles.BoxInner}>
                  <Image src={Home3} alt="Home13" title=" " loading="lazy" className={styles.Image} />
                  <div>
                    <h3>{HomeData?.Row4[language]?.Content4[0]}</h3>
                    <p>{HomeData?.Row4[language]?.Content4[1]}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <Image src={Row4e} alt="Home12" title=" " loading="lazy" className={styles.Image} />
                <div>
                  <h3>{HomeData?.Row4[language]?.Content5[0]}</h3>
                  <p>{HomeData?.Row4[language]?.Content5[1]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.BottomWrapper}>
          <div className={styles.BoxWrapper}>
            <div className={styles.BoxInner}>
              <Image src={Row4g} alt="Home7" title=" " loading="lazy" className={styles.Image} />
              <h3>{HomeData?.Row4[language]?.Content6[0]}</h3>
              <p>{HomeData?.Row4[language]?.Content6[1]}</p>
            </div>
          </div>

          <div className={styles.BoxWrapper}>
            <div className={styles.BoxInner}>
              <Image src={Row4f} alt="Home8" title=" " loading="lazy" className={styles.Image} />
              <h3>{HomeData?.Row4[language]?.Content7[0]}</h3>
              <p>{HomeData?.Row4[language]?.Content7[1]}</p>
            </div>
          </div>

          <div className={styles.BoxWrapper}>
            <div className={styles.BoxInner}>
              <Image src={Row4d} alt="Home7" title=" " loading="lazy" className={styles.Image} />
              <h3>{HomeData?.Row4[language]?.Content8[0]}</h3>
              <p>{HomeData?.Row4[language]?.Content8[1]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Row4;
