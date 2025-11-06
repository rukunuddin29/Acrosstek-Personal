'use client';
import React from 'react';
import Image from 'next/image';
import styles from './Galaxy.module.scss';
import orbit1 from '../../assets/image/orbit1.png'
import orbit2 from '../../assets/image/orbit2.png'
import orbit3 from '../../assets/image/orbit3.png'
import orbit4 from '../../assets/image/orbit4.png'
import saudia from '../../assets/image/saudia.png'
import australia from '../../assets/image/australia.png'
import britain from '../../assets/image/britain.png'
import orbitpm from '../../assets/image/orbitpm.png'
import orbitds from '../../assets/image/orbitds.png'
import orbitgohigh from '../../assets/image/orbitgohigh.png'
import orbitn8n from '../../assets/image/orbithiren8n.png'
import orbitnocode from '../../assets/image/orbitnocode.png'

import usa from '../../assets/image/usa.png'
import india from '../../assets/image/india.png'
import swiss from '../../assets/image/swiss.png'
import germany from '../../assets/image/germany.png'
import performance from '../../assets/image/performance.png'


function Galaxy() {
  return (
    <div className={styles.galaxyBg}>
      <h2>
        One solution to source, classify, and <span>manage any contingent </span>
        worker, globally and compliantly
      </h2>

      <div className={styles.orbitContainer}>
        <div className={styles.outercircle}>
           <div className={styles.centerCircle}>
      <div className={styles.textWrapper}>
        Our <br />
        <span>Service</span>
      </div>
    </div>
        </div>
        <div className={`${styles.orbit} ${styles.orbit2}`}>
          <div className={styles.north}>
             <Image src={orbit1} alt="North" width={90} height={90} />
          </div>
           <div className={styles.south}>
             <Image src={orbit2} alt="North" width={60} height={60} />
          </div>
          <div className={styles.east}>
             <Image src={orbit4} alt="North" width={60} height={60} />
          </div>
          <div className={styles.west}>
             <Image src={orbit3} alt="North" width={60} height={60} />
          </div>
          <div className={styles.southeast}>
             {/* <Image src={saudia} alt="North" width={25} height={20} /> */}
          </div>
        </div>
        <div className={`${styles.orbit} ${styles.orbit3}`}>
          <div className={styles.north2}>
            <Image src={india} alt="North" width={40} height={0} />
            
          </div>
           <div className={styles.northeast2}>
             <Image src={britain} alt="North"  width={40} height={0} />
          </div> 
          <div className={styles.east2}>
              <Image src={usa} alt="North" width={40} height={0} />
          </div>
          <div className={styles.west2}>
             <Image src={germany} alt="North"  width={40} height={0} />
          </div>
          <div className={styles.south2}>
             <Image src={swiss} alt="North"  width={40} height={0} />
          </div>
           {/* <div className={styles.southwest2}>
             <Image src={orbitnocode} alt="North"  width={250} height={0} />
          </div> */}
        </div>
        <div className={`${styles.orbit} ${styles.orbit4}`}>
  <div className={styles.north3}>
    <div className={styles.imageWrapper}>
      <Image src={orbitn8n} alt="North" width={250} height={0} />
      {/* <div className={styles.infoBox}>North info</div> */}
    </div>
  </div>

  <div className={styles.south3}>
    <div className={styles.imageWrapper}>
      <Image src={orbitds} alt="South" width={200} height={0} />
      {/* <div className={styles.infoBox}>South info</div> */}
    </div>
  </div>

  <div className={styles.east3}>
    <div className={styles.imageWrapper}>
      <Image src={orbitpm} alt="East" width={250} height={0} />
      <div className={styles.infoBox}>
         <Image src={performance} alt="North" width={250} height={0} />
      </div>
    </div>
  </div>

  <div className={styles.west3}>
    <div className={styles.imageWrapper}>
      <Image src={orbitgohigh} alt="West" width={250} height={0} />
      {/* <div className={styles.infoBox}>West info</div> */}
    </div>
  </div>

  <div className={styles.southwest3}>
    <div className={styles.imageWrapper}>
      <Image src={orbitnocode} alt="Southwest" width={250} height={0} />
      {/* <div className={styles.infoBox}>Southwest info</div> */}
    </div>
  </div>
</div>

        </div>
      </div>

  );
}

export default Galaxy;
