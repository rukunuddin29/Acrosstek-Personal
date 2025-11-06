"use client";

import React, { useState } from "react";
import Row from "./Row";
import styles from "./Faq.module.scss";
import Blur1 from "@/assets/svg/AIPage/Blur1.svg";
import Blur2 from "@/assets/svg/AIPage/Blur2.svg";
import Image from "next/image";

const FAQ = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={styles.FAQ}>
      <div className={styles.TextWrapper}>
        <div className={styles.Blur1}>
          <Image src={Blur1} alt="blur shape" width={400} height={400} />
        </div>
        <div className={styles.Blur2}>
         <Image src={Blur2} alt="blur shape" width={400} height={400} />
        </div>

        <h2>
          Frequently <span>Asked</span> Questions
        </h2>
      </div>

      <div className={styles.BottomContentWrapper}>
        {data?.map((item, index) => (
          <Row
            key={index}
            data={item}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
