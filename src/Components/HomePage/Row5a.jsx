"use client";

import React, { useEffect, useState } from "react";
import styles from "../../app/Home.module.scss";
import Image from "next/image";
import { HireAnywhere, WholeWorld } from "@/assets/image";

function Row5a() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Run only in client-side
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    handleResize(); // Set initial width
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={styles.Row5a}>
      <h2>
        The world is full of talent. Why hire locally when the{" "}
        <span>best talent</span> is everywhere?
      </h2>
      <p>
        4000+ developers. 120+ skill sets. Global from day one. Tap into a
        diverse talent pool, and start hiring, onboarding, and scaling your
        team effortlessly.
      </p>

      {width < 631 ? (
        <Image
          src={HireAnywhere}
          alt="Hire Anywhere"
          // width={800}
          // height={600}
          className={styles.image}
        />
      ) : (
        <Image
          src={WholeWorld}
          alt="World Banner"
          // width={400}
          // height={100}
          className={styles.image}
        />
      )}
    </div>
  );
}

export default Row5a;
