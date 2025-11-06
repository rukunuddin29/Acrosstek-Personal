'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '../../app/Home.module.scss';
import {
  AlianceBank,
  Catch,
  CroweLogo,
  formstack,
  getaround,
  HingeHealth,
  Lattice,
  lifemd,
  nauto,
  Pine_Labs,
  Sword,
  userinterviews,
  zight,
} from '../../assets/image';
import img1 from '../../assets/image/person1.png';
import img2 from '../../assets/image/person2.png';
import img3 from '../../assets/image/person3.png';
import { HomeData } from '@/PageData/HomeData';

function Partners() {
  const language = 'English'; // fixed invalid destructuring

  const [width, setWidth] = useState(0);

  useEffect(() => {
    // SSR-safe width detection
    const handleResize = () => setWidth(window.innerWidth);
    handleResize(); // set initial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={styles.PartnerSection}>
      <h5><span>________________</span> Our Trusted Partners <span>________________</span></h5>


      <div className={styles.hirerow}>
        <div className={styles.avatar}>
          <Image src={img1} alt="person1" width={50} height={50} />
          <Image src={img2} alt="person2" width={50} height={50} />
          <Image src={img3} alt="person3" width={50} height={50} />
        </div>
        <p className={styles.hiretext}>Used by 100+ Hiring Managers Globally</p>
      </div>

      {/* DESKTOP VIEW */}
      {width >= 631 && (
        <div className={styles.PartnersContainer}>
          <div className={styles.caseStudy}>
            <Image src={lifemd} alt="lifemd" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={Sword} alt="Sword" width={300} height={200} loading="eager" />
            <span>case study</span>
            <div className={styles.popupBox}>
              <h3>Sword Technologies</h3>
              <p>
                Sword Technologies is a global leader in digital solutions, helping
                businesses transform their operations with innovative software,
                cybersecurity, and cloud services.
              </p>
            </div>
          </div>
          <div className={styles.caseStudy}>
            <Image src={CroweLogo} alt="CroweLogo" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={formstack} alt="formstack" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={AlianceBank} alt="AlianceBank" width={300} height={200} loading="eager" />
            <span>case study</span>
            <div className={styles.popupBox}>
              <h3>Alliance Bank</h3>
              <p>
                Discover how Alliance Bank boosted digital engagement through a secure,
                user-friendly online banking experience with a modern interface and
                faster onboarding.
              </p>
            </div>
          </div>
          <div className={styles.caseStudy}>
            <Image src={zight} alt="zight" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={Pine_Labs} alt="Pine_Labs" width={300} height={200} loading="eager" />
            <span>case study</span>
            <div className={styles.popupBox}>
              <h3>Pine Labs</h3>
              <p>
                Learn how Pine Labs improved payment solutions by streamlining POS
                processes, enhancing user experience, and increasing transaction
                efficiency for merchants.
              </p>
            </div>
          </div>
          <div className={styles.caseStudy}>
            <Image src={Catch} alt="Catch" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={userinterviews} alt="userinterviews" width={300} height={200} loading="eager" />
            <span>case study</span>
            <div className={styles.popupBox}>
              <h3>User Interviews</h3>
              <p>
                See how User Interviews streamlined research workflows, enabling faster
                insights and improved product decisions through a user-friendly
                platform.
              </p>
            </div>
          </div>
          <div className={styles.caseStudy}>
            <Image src={getaround} alt="getaround" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={HingeHealth} alt="HingeHealth" width={300} height={200} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={nauto} alt="nauto" width={300} height={200} loading="eager" />
            <span>case study</span>
            <div className={styles.popupBox}>
              <h3>Nauto</h3>
              <p>
                Discover how Nauto enhanced fleet safety with AI-powered driver
                monitoring, reducing incidents and improving overall road safety.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE VIEW */}
      {width < 631 && (
        <div className={styles.PartnersContainer}>
          <div className={styles.caseStudy}>
            <Image src={lifemd} alt="lifemd" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={Sword} alt="Sword" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={CroweLogo} alt="CroweLogo" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={formstack} alt="formstack" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={AlianceBank} alt="AlianceBank" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={zight} alt="zight" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={Pine_Labs} alt="Pine_Labs" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={Catch} alt="Catch" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={userinterviews} alt="userinterviews" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={getaround} alt="getaround" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={HingeHealth} alt="HingeHealth" width={200} height={150} loading="eager" />
          </div>
          <div className={styles.caseStudy}>
            <Image src={nauto} alt="nauto" width={200} height={150} loading="eager" />
          </div>
        </div>
      )}
    </div>
  );
}

export default Partners;
