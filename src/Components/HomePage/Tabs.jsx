'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import HomeHero from '../../assets/image/HomeHero.png';
import tabs1 from '../../assets/image/tabs1.png';
import tabs2 from '../../assets/image/tabs2.png';
import tabs3 from '../../assets/image/tabs3.png';
import tabs4 from '../../assets/image/tabs4.png';
import styles from './Tabs.module.scss';
import Button from '../Button/Button';


const tabData = [
  {
    id: 'tab1',
    head:'Independend Contactor',
    title: 'Source & engage independent talent at scale',
    text: 'Source new talent or manage pre-identified freelancers into one compliant, centralized solution gaining full visibility and control over your spend',
    img: tabs1,
  },
  {
    id: 'tab2',
    title: 'High-impact talent, ',
    head:'Staff augmentation',
    title2:'fully embedded',
    text: 'Quickly source and deploy qualified professionals across functions, fully integrated into your workflows and systems, without compliance headaches.',
    img: tabs2,
  },
  {
    id: 'tab3',
    head:'Outsourcing',
    title: 'Outcome-driven teams,',
    title2:' delivered globally',
    text: 'Acrosstek builds and manages full teams to execute defined workflows or projects, compliantly, efficiently, and under one contract.',
    img: tabs3,
  },
  {
    id: 'tab4',
    head:'C2 Hiring',
    title:'Contract-To-Hire',
    title2:' (C2H) services',
    text: 'ACROSSTEK™ makes tech hiring easy with our Contract-To-Hire (C2H) services. Do you want to grow quickly but first need to test the waters? Our model allows you to bring in qualified, pre-screened developers on a Contract to hire mode, and you can hire them permanently only when you are confident.',
    img: tabs4,
  },
];

export default function Tabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.tabsSection}>
      
    <div className={styles.bg3}>
      
      {/* Foreground content */}
      <div className={styles.content}>
        <h2 className={styles.head}>One solution, every <span>Contingent model</span></h2>
 <p className={styles.para}>        ACROSSTEK provides comprehensive contractor services that deliver results. Our proven system ensures you get the right talent with complete peace of mind.</p>

        <div className={styles.tabList}>
          {tabData.map((tab, idx) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeIndex === idx ? styles.active : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              {tab.head}
            </button>
          ))}
        </div>

        <div className={styles.card}>
          <div className={styles.left}>
            <h2 >{tabData[activeIndex].title}<span>{tabData[activeIndex].title2}</span></h2>
            <p>{tabData[activeIndex].text}</p>
            <Button
            text={"Start Hiring"}
            width={12}
            height={3.5}
            mx={2}
            onClick={() => router.push("/adaptive-hiring")}
          />
          </div>

          <div className={styles.right}>
            <Image
              src={tabData[activeIndex].img}
              alt={tabData[activeIndex].title}
              fill
              className={styles.image}
            />


          </div>
        </div>
      </div>
    </div>

      
    </div>
  );
}
