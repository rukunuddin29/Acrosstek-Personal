"use client";

import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import styles from './Button.module.scss';

const Button = ({
  text,
  height,
  width,
  mx = 1,
  inverse = false,
  disabled = false,
  onClick,
  hide = false,
  bgColor,
  boxShadow,
  border,
  color,
}) => {
  const [mouseEnter, setMouseEnter] = useState(false);

  return (
    <button
      className={`${inverse ? styles.Button2 : styles.Button} ${
        mouseEnter ? styles.Hover : ""
      } ${hide ? styles.HideMobile : ""}`}
      style={{
        width: `${mouseEnter ? width + mx : width}rem`,
        height: `${height}rem`,
        background: bgColor,
        boxShadow,
        border: `2px solid ${border}`,
        color,
      }}
      onMouseEnter={() => setMouseEnter(true)}
      onMouseLeave={() => setMouseEnter(false)}
      disabled={disabled}
      onClick={onClick}
    >
      {disabled ? (
        "Loading..."
      ) : (
        <>
          {text}
          <span>
            <FaChevronRight size="1rem" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2rem"
              height="2rem"
              className={styles.svg}
            >
              <circle
                cx=".9rem"
                cy=".9rem"
                r=".8rem"
                strokeLinecap="round"
                fill={color ?? "#F66957"}
                stroke={color ?? "#F66957"}
              />
            </svg>
          </span>
        </>
      )}
    </button>
  );
};

export default Button;
