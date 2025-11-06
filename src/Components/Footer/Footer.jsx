"use client";
import React, { useState } from "react";
import { FooterData } from "@/PageData/HomeData";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaRegClock,
} from "react-icons/fa";
import { FaLocationDot, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Button from "../Button/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";

// import { FaLocationDot } from "react-icons/fa6";
import Logo from "../../assets/image/logo.png";
import styles from "./Footer.module.scss";
import Link from "next/link";

const Footer = () => {
  const [language] = useState("English");
  const router = useRouter();

  return (
    <footer className={styles.Footer} id="footer">
      <div className={styles.TopSection}>
        <div className={styles.Top}>
          <div className={styles.Text}>
            {FooterData?.Top?.[language]?.Text?.[0]}{" "}
            <span>{FooterData?.Top?.[language]?.Text?.[1]}</span>{" "}
            {FooterData?.Top?.[language]?.Text?.[2]}
          </div>

          <Button
            text={FooterData?.Top?.[language]?.Btn}
            width={14.625}
            height={3.8125}
            onClick={() => router.push("/hire-developer")}
          />
        </div>

        <div className={styles.Bottom}>
          <div className={styles.CardWrapperOuter}>
            <img
              src={FooterData?.Content[language]?.image1}
              height="100%"
              width="100%"
              alt="Hire top developer"
              className={styles.img1}
              loading="lazy"
              title=" "
            />
            <img
              src={FooterData?.Content[language]?.image3}
              height="100%"
              width="100%"
              alt="Hire top developer"
              className={styles.img2}
              loading="lazy"
              title=" "
            />
            <img
              src={FooterData?.Content[language]?.image4}
              height="100%"
              width="100%"
              alt="Hire a dedicated developer"
              className={styles.img3}
              loading="lazy"
              title=" "
            />
            <img
              src={FooterData?.Content[language]?.image5}
              height="100%"
              width="100%"
              alt="Hire a developer at acrosstek"
              className={styles.img4}
              loading="lazy"
              title=" "
            />

            <div className={styles.CardWrapper}>
              <div className={styles.CardWrapperInner}>
                <div className={styles.CardTop}>
                  <div className={styles.CardTopLeft}>
                    <img
                      src={FooterData?.Content[language]?.image2}
                      height="100%"
                      width="100%"
                      alt="Hire full stack developer"
                      loading="lazy"
                      title=" "
                    />

                    <div className={styles.TopContentSection}>
                      <div className={styles.NameSection}>
                        <h2>{FooterData?.Content[language]?.name}</h2>

                        <p>
                          <FaRegClock />
                          {FooterData?.Content[language]?.exp} year Exp
                        </p>
                      </div>

                      <div className={styles.DetailsSection}>
                        <p>{FooterData?.Content[language]?.profession}</p>
                        <p>
                          <FaLocationDot />
                          {FooterData?.Content[language]?.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={styles.SkillsMobile}>
                    {FooterData?.Top[language]?.Skill}
                    {FooterData.Content[language]?.skills?.map((s, i) => (
                      <p key={i}>{s}</p>
                    ))}
                  </div>

                  <div className={styles.CardTopRight}>
                    {FooterData?.Content[language]?.description}
                  </div>
                </div>

                <div className={styles.CardBottom}>
                  {FooterData?.Top[language]?.Skill}{" "}
                  {FooterData.Content[language]?.skills?.map((s, i) => (
                    <p key={i}>{s}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.BottomSection}>
        <div className={styles.Row1}>
          <div className={styles.Left}>
            <Image
              src={Logo}
              alt="Acrosstek Logo"
              loading="lazy"
              title="Acrosstek Logo"
              height={0}
              width={225}
            />
            <p>{FooterData?.Bottom[language]?.p}</p>
          </div>

          <div className={styles.Right}>
            <Link href="/blogs">{FooterData?.Bottom[language]?.Link1}</Link>
            {/* <Link onClick={() => dispatch(setPopup({ state: true, type: "jobSeeker" }))}>
                                                        {FooterData?.Bottom[language]?.Link2}
                                                </Link> */}
            <Link href="/hire-developer">
              {FooterData?.Bottom[language]?.Link3}
            </Link>
            <Link href="/contact-us">
              {FooterData?.Bottom[language]?.Link4}
            </Link>
          </div>
        </div>

        <div className={styles.Row2}>
          <div className={styles.FooterNav}>
            <Link href="/blogs">{FooterData?.Bottom[language]?.Link1}</Link>
            {/* <Link onClick={() => dispatch(setPopup({ state: true, type: "jobSeeker" }))}>
                                                        {FooterData?.Bottom[language]?.Link2}
                                                </Link> */}
            <Link href="/hire-developer">
              {FooterData?.Bottom[language]?.Link3}
            </Link>
            <Link href="/contact-us">
              {FooterData?.Bottom[language]?.Link4}
            </Link>
          </div>
          <div className={styles.col}>
            <Link href="/hire-reactjs-developer">
              {FooterData?.Bottom[language]?.Tech1}
            </Link>
            <Link href="/hire-java-developer">
              {FooterData?.Bottom[language]?.Tech2}
            </Link>
            <Link href="/hire-dot-net-developer">
              {FooterData?.Bottom[language]?.Tech3}
            </Link>
            <Link href="/hire-angular-developer">
              {FooterData?.Bottom[language]?.Tech4}
            </Link>
          </div>

          <div className={styles.col}>
            <Link href="/hire-nodejs-developer">
              {FooterData?.Bottom[language]?.Tech5}
            </Link>
            <Link href="/hire-aws-developer">
              {FooterData?.Bottom[language]?.Tech6}
            </Link>
            <Link href="/hire-azure-developer">
              {FooterData?.Bottom[language]?.Tech7}
            </Link>
            <Link href="/hire-android-developer">
              {FooterData?.Bottom[language]?.Tech8}
            </Link>
          </div>

          <div className={styles.col}>
            <Link href="/hire-ui-ux-developer">
              {FooterData?.Bottom[language]?.Tech9}
            </Link>
            <Link href="/hire-c-developer">
              {FooterData?.Bottom[language]?.Tech10}
            </Link>
            <Link href="/hire-c-plus-developer">
              {FooterData?.Bottom[language]?.Tech11}
            </Link>
            <Link href="/hire-flutter-developer">
              {FooterData?.Bottom[language]?.Tech12}
            </Link>
          </div>

          <div className={styles.col}>
            <Link href="/hire-react-native-developer">
              {FooterData?.Bottom[language]?.Tech13}
            </Link>
            <Link href="/hire-ror-developer">
              {FooterData?.Bottom[language]?.Tech14}
            </Link>
            <Link href="/hire-mean-developer">
              {FooterData?.Bottom[language]?.Tech15}
            </Link>
            <Link href="/hire-mern-developer">
              {FooterData?.Bottom[language]?.Tech16}
            </Link>
          </div>

          <div className={styles.col}>
            <Link href="/hire-swift-developer">
              {FooterData?.Bottom[language]?.Tech17}
            </Link>
            <Link href="/hire-vuejs-developer">
              {FooterData?.Bottom[language]?.Tech18}
            </Link>
            <Link href="/hire-ai-ml-developer">
              {FooterData?.Bottom[language]?.Tech19}
            </Link>
            <Link href="/hire-automation-developer">
              {FooterData?.Bottom[language]?.Tech20}
            </Link>
          </div>

          <div className={styles.SocialIconsMob}>
            <div className={styles.Icon}>
              <FaFacebookF />
            </div>
            <div className={styles.Icon}>
              <FaXTwitter />
            </div>
            <div className={styles.Icon}>
              <FaInstagram />
            </div>
            <div
              className={styles.Icon}
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/company/acrosstek/",
                  "_blank"
                )
              }
            >
              <FaLinkedinIn />
            </div>
          </div>
        </div>

        <div className={styles.Row3}>
          <div className={styles.col}>
            <div className={styles.icon}>
              <MdEmail />
            </div>
            <div className={styles.text}>
              <h6>{FooterData?.Bottom[language]?.Contact1[0]}</h6>
              <h5>{FooterData?.Bottom[language]?.Contact1[1]}</h5>
            </div>
          </div>

          <div className={styles.col}>
            <div className={styles.icon}>
              <FaLocationDot />
            </div>
            <div className={styles.text}>
              <h6>{FooterData?.Bottom[language]?.Contact2[0]}</h6>
              <h5>{FooterData?.Bottom[language]?.Contact2[1]}</h5>
            </div>
          </div>

          <div className={styles.col}>
            <div className={styles.icon}>
              <FaLocationDot />
            </div>
            <div className={styles.text}>
              <h6>{FooterData?.Bottom[language]?.Contact3[0]}</h6>
              <h5>{FooterData?.Bottom[language]?.Contact3[1]}</h5>
            </div>
          </div>
        </div>

        <div className={styles.Row4}>
          <div className={styles.Right}>
            <p className={styles.CopyRight}>
              {FooterData?.Bottom[language]?.Row4a[0]}
              <a
                href={`https://${FooterData?.Bottom[language]?.Row4a[1]}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {FooterData?.Bottom[language]?.Row4a[1]}{" "}
              </a>
              {FooterData?.Bottom[language]?.Row4a[2]}
            </p>
            <Link href="/privacy-policy">
              | {FooterData?.Bottom[language]?.Row4b}
            </Link>
            <Link href="/terms-condition">
              | {FooterData?.Bottom[language]?.Row4c}
            </Link>
            <Link href="/why-india">
              | {FooterData?.Bottom[language]?.Row4d}{" "}
            </Link>
            <Link href="/about-us">
              | {FooterData?.Bottom[language]?.Row4e}
            </Link>
            <Link href="/sitemap">| {FooterData?.Bottom[language]?.Row4f}</Link>
          </div>

          <div className={styles.Left}>
            <div className={styles.Icon}>
              <FaFacebookF />
            </div>
            <div className={styles.Icon}>
              <FaXTwitter />
            </div>
            <div className={styles.Icon}>
              <FaInstagram />
            </div>
            <div
              className={styles.Icon}
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/company/acrosstek/",
                  "_blank"
                )
              }
            >
              <FaLinkedinIn />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
