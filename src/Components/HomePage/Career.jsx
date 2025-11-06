'use client';
import React from 'react';
import styles from './Career.module.scss';
import rocket from '../../assets/image/rocket.png';
import Image from 'next/image';
import career1 from '../../assets/image/career1.png'
import career2 from '../../assets/image/career2.png'
import career3 from '../../assets/image/career3.png'

function Career() {
  return (
    <div className={styles.career}>
      <div className={styles.topSection}>
        <div className={styles.left}>
          <div className={styles.tags}>🚀 For Developers</div>
          <h2>
            Build a <span>Career</span>, Not Just a Gig
          </h2>
          <p>
            Join an elite network of developers who work on cutting-edge projects with top global
            companies. Your skills deserve premium opportunities.
          </p>
          <div className={styles.boxes}>
            
            <div className={styles.box}>

              <Image src={career1} alt="Rocket" width={80} className={styles.career1}/>
                <h3>Long-Term Projects</h3>
                <p>Work on meaningful projects that span months, not just gigs
</p>
            </div>

            <div className={styles.box}>
               <Image src={career2} alt="Rocket" width={80} className={styles.career1}/>
               <h3>Discovery Call
</h3><p>99% of our developers get matched with their next project seamlessly

</p></div>
            
            <div className={styles.box}>
               <Image src={career3} alt="Rocket" width={80} className={styles.career1}/>
              <h3>Free Consultation
</h3>
<p>Connect with world-class peers and industry leaders across continents
</p></div>
          </div>
        </div>

        <div className={styles.right}>
          <Image src={rocket} alt="Rocket" />
        </div>
      </div>

       <div className={styles.bottomSection}>
  <div className={styles.box}>
    <h1>$120K+</h1>
    <p>Average Developer Salary</p>
  </div>
  <div className={styles.box}>
    <h1>6 Months</h1>
    <p>Average Project Length</p>
  </div>
  <div className={styles.box}>
    <h1>95%</h1>
    <p>Developer Satisfactions</p>
  </div>
  <div className={styles.box}>
    <h1>95%</h1>
    <p>Countries Represented</p>
  </div>
  <div className={styles.box}>
    <h1>99%</h1>
    <p>Rematchd rate</p>
  </div>
</div>

      </div>

  );
}

export default Career;
