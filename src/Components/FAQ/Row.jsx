"use client";

import React from "react";
import DownArrowIcon from "@/assets/svg/DownArrowIcon.svg";
import styles from "./Faq.module.scss";
import { FaChevronDown } from "react-icons/fa";

const Row = ({ data, isOpen, onToggle }) => {
  return (
    <div className={styles.Row}>
      <div className={styles.FAQQuestions} onClick={onToggle}>
        <h3>{data?.question}</h3>
        <i className={isOpen ? styles.active : ""}>
          {/* <DownArrowIcon /> */}
          <FaChevronDown />

        </i>
      </div>

      <div className={`${styles.FAQAnswers} ${isOpen ? styles.active : ""}`}>
        {data?.answer}
      </div>
    </div>
  );
};

export default Row;
