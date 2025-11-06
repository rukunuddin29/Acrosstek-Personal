"use client";

import React from 'react'
import styles from "./Testimonial.module.scss";
import Button from '../Button/Button';
import { useRouter } from "next/navigation";

function Testimonial() {
  const router = useRouter();
  const language = "English"; // default for now
  const isLoadingTest = false; // just for safe rendering

  const testData = {
    English: [
      {
        _id: "66c5937683c9c6232bc8b111",
        title: "CTO @avenga",
        name: "David Schultz",
        altText: "Founder CTO at Avenga",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724941484439_testimonial.png?alt=media&token=d8d338db-888f-4cae-abad-9a2fcfe8c386",
        description:
          "The talent provided was exceptional, and the Acrosstek team demonstrated the same level of excellence. They managed every aspect of the process from start to finish, attentively listened to my requirements, and delivered the best possible outcome.",
      },
      {
        _id: "66c5929c83c9c6232bc8b10f",
        title: "Project Head @Cibros",
        altText: "Founder Project Head at Cibros",
        name: "Bill Bowen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724224126747_testimonial.png?alt=media&token=e9002772-f8f7-45d9-aaae-963ebf13b028",
        description:
          "My experience has been excellent. The account managers have taken the time to understand my project thoroughly and paired me with the perfect talent. The talent provided has been outstanding, demonstrating exceptional communication & problem-solving skills.",
      },
      {
        _id: "66c590ba83c9c6232bc8b105",
        title: "Head of Innovation @Seers",
        altText: "Founder Head of Innovation at Seers",
        name: "Century Linen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724223667968_testimonial.png?alt=media&token=682fd3a2-4ed9-4f06-9a2b-be9b56aa487c",
        description:
          "From account management to initial onboarding & also to the talent hired all have been candid and talented. Fee structure & transactions has been very transparent. Quality of engagement with talent (overseas) has been outstanding & the quality.",
      },
    ],
    German: [
      {
        _id: "66c5937683c9c6232bc8b111",
        title: "CTO @avenga",
        name: "David Schultz",
        altText: "Founder CTO at Avenga",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724941484439_testimonial.png?alt=media&token=d8d338db-888f-4cae-abad-9a2fcfe8c386",
        description:
          "The talent provided was exceptional, and the Acrosstek team demonstrated the same level of excellence. They managed every aspect of the process from start to finish, attentively listened to my requirements, and delivered the best possible outcome.",
      },
      {
        _id: "66c5929c83c9c6232bc8b10f",
        title: "Project Head @Cibros",
        altText: "Founder Project Head at Cibros",
        name: "Bill Bowen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724224126747_testimonial.png?alt=media&token=e9002772-f8f7-45d9-aaae-963ebf13b028",
        description:
          "My experience has been excellent. The account managers have taken the time to understand my project thoroughly and paired me with the perfect talent. The talent provided has been outstanding, demonstrating exceptional communication & problem-solving skills.",
      },
      {
        _id: "66c590ba83c9c6232bc8b105",
        title: "Head of Innovation @Seers",
        altText: "Founder Head of Innovation at Seers",
        name: "Century Linen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724223667968_testimonial.png?alt=media&token=682fd3a2-4ed9-4f06-9a2b-be9b56aa487c",
        description:
          "From account management to initial onboarding & also to the talent hired all have been candid and talented. Fee structure & transactions has been very transparent. Quality of engagement with talent (overseas) has been outstanding & the quality.",
      },
    ],
    French: [
      {
        _id: "66c5937683c9c6232bc8b111",
        title: "CTO @ avenga",
        altText: "Founder CTO at Avenga",
        name: "David Schultz",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724941484439_testimonial.png?alt=media&token=d8d338db-888f-4cae-abad-9a2fcfe8c386",
        description:
          "The talent provided was exceptional, and the Acrosstek team demonstrated the same level of excellence. They managed every aspect of the process from start to finish, attentively listened to my requirements, and delivered the best possible outcome.",
      },
      {
        _id: "66c5929c83c9c6232bc8b10f",
        title: "Project Head @ Cibros",
        altText: "Founder Project Head at Cibros",
        name: "Bill Bowen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724224126747_testimonial.png?alt=media&token=e9002772-f8f7-45d9-aaae-963ebf13b028",
        description:
          "My experience has been excellent. The account managers have taken the time to understand my project thoroughly and paired me with the perfect talent. The talent provided has been outstanding, demonstrating exceptional communication & problem-solving skills.",
      },
      {
        _id: "66c590ba83c9c6232bc8b105",
        title: "Head of Innovation @ Seers",
        altText: "Founder Head of Innovation at Seers",
        name: "Century Linen",
        image:
          "https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FTestimonial%2F1724223667968_testimonial.png?alt=media&token=682fd3a2-4ed9-4f06-9a2b-be9b56aa487c",
        description:
          "From account management to initial onboarding & also to the talent hired all have been candid and talented. Fee structure & transactions has been very transparent. Quality of engagement with talent (overseas) has been outstanding & the quality.",
      },
    ],
  };

  return (
    <div className={styles.Testimonial}>
      {language === "English" ? (
        <h2>
          Helping tech leaders <span>find the exact talent</span> they need.
        </h2>
      ) : language === "German" ? (
        <h2>
          Wir helfen Tech-Führungskräften, <span>genau das Talent</span> zu finden, das sie brauchen.
        </h2>
      ) : (
        <h2>
          Helping tech leaders <span>genau das Talent</span> they need.
        </h2>
      )}

      {isLoadingTest ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
      ) : (
        <div className={styles.ContentSectionWrapper}>
          {testData[language]?.map((item, index) => (
            <div key={index} className={styles.BoxWrapper}>
              <div className={styles.BoxInner}>
                <h3>Founder {item?.title}</h3>

                <div className={styles.ImageContainer}>
                  <div className={styles.ImageWrapper}>
                    <img
                      src={item?.image}
                      alt={item?.altText}
                      loading="lazy"
                      height={"100%"}
                      width={"100%"}
                      title=" "
                    />
                  </div>
                  <h4>{item?.name}</h4>
                </div>
                <p>{item?.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.contact}>
        <Button
          text={"Contact us"}
          width={22.25}
          height={4.3125}
          mx={5}
          onClick={() => router.push("/contact-us")}
        />
      </div>
    </div>
  );
}

export default Testimonial;
