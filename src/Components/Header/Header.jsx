"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CgRemote } from "react-icons/cg";
import { FaUsers } from "react-icons/fa";
import { GiGrowth } from "react-icons/gi";
import { IoSettingsOutline } from "react-icons/io5";
// import { useDispatch, useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { HeaderData } from "@/PageData/HomeData";
import DownIcon from "../../assets/icon/DownIcon.svg";
import BackSvg from "../../assets/svg/Back.svg";
import ServicePopup from "../ServicePopup/ServicePopup";
import { FaRegClock } from "react-icons/fa";
import { TfiWorld } from "react-icons/tfi";
import Logo from '../../assets/image/logo.png'

import {
  ContactMobMenu,
  DeveloperMobMenu,
  HomeMenu,
  JobMobMenu,
  Language,
  MobileJobs,
  MobileMenu,
  MobileService,
  ServiceMobMenu,
} from "../../assets/svg/svgIndex";
// import {
//   fetchLanguageFromLocal,
//   setLanguage,
//   setScrollAbove,
// } from "../../redux/slice/tempSlice";
import Button from "../Button/Button";
import styles from "./Header.module.scss";
import { IoMdSettings } from "react-icons/io";
import { BsArrowRepeat } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";

const Header = () => {
  // const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const [activePop, setActivePop] = useState(false);
  const [activePopMob, setActivePopMob] = useState(false);
  const [activePopMob1, setActivePopMob1] = useState(false);
  const [activePop1, setActivePop1] = useState(false);

  // const { language } = useSelector((state) => state.temp);
  const [language, setLanguageLocal] = useState("English");

  const handleMobMenu1 = () => {
    setActivePopMob(!activePopMob);
    setActivePopMob1(false);
  };
  const handleMobMenu2 = () => {
    setActivePopMob1(!activePopMob1);
    setActivePopMob(false);
  };

  useEffect(() => {
    // dispatch(fetchLanguageFromLocal());
  }, []);

  const handleLanguage = (e) => {
    // dispatch(setLanguage(e.target.value));
    setLanguageLocal(e.target.value);
  };

  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [openLangMenu, setOpenLanguageMenu] = useState(false);

  const handleClickMeet = () => {
    setOpenMobileMenu(false);
    window.open(
      "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ322nmbuoVeVh27ShtxIbkgCtGl_HkVyqQLSkr33r2BhB48fLq_MG0zu2dNolLlRpFOsBqgraR3",
      "_blank"
    );
  };

  const handleMobileMenu = () => {
    // dispatch(setScrollAbove(false));
    setOpenMobileMenu(true);
  };

  const [activeServiceMob, setActiveServiceMob] = useState(false);

  const handleMobServiceMenu = (e) => {
    e.stopPropagation();
    setActiveServiceMob(!activeServiceMob);
    setActivePopMob(false);
    setActivePopMob1(false);
  };

  return (
    <>
      {/* <div className={`${styles.MobileNavFooter} `}>
        <Link
          href="/services"
          className={pathname === "/services" ? styles.active : ""}
        >
          
          {HeaderData[language]?.MobLink1}
        </Link>

        <Link href="/jobs" className={pathname === "/jobs" ? styles.active : ""}>
          
          {HeaderData[language]?.MobLink2}
        </Link>
        <Link href="/" className={pathname === "/" ? styles.active : ""}>
          <img
            src={HomeMenu}
            alt="menu"
            title=" "
            loading="eager"
            height={"100%"}
            width={"100%"}
          />
          {HeaderData[language]?.MobLink3}
        </Link>

        <p
          className={`${styles.LanguageOptions} ${
            openLangMenu ? styles.Active : ""
          }`}
          onClick={() => setOpenLanguageMenu(!openLangMenu)}
        >
        
          {HeaderData[language]?.MobLink4}

          <span
            className={styles.Lang}
            onClick={() => setLanguageLocal("English")}
          >
            EN
          </span>
          <span
            className={styles.Lang}
            onClick={() => setLanguageLocal("German")}
          >
            GE
          </span>
          <span
            className={styles.Lang}
            onClick={() => setLanguageLocal("French")}
          >
            FR
          </span>
        </p>

        <p onClick={handleMobileMenu}>
         
          {HeaderData[language]?.MobLink5}
        </p>
      </div> */}

      <header className={styles.Header}>
        <div className={styles.LeftWrapper}>
          <Image
  src={Logo}
  alt="Acrosstek Logo"
  onClick={() => router.push("/")}
  title="Acrosstek Logo"
  loading="eager"
  height={60}
  width={120}
  className={styles.HideImg}
/>

          <nav>
            <div
              className={`${styles.ForCompanies} ${styles.BlinkingBracket} ${
                pathname === "/" ? styles.active : ""
              }`}
            >
              <p onClick={() => router.push("/")}>{"For Companies"}</p>
              {/* <DownIcon /> */}
              <div
                className={`${styles.Options}`}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => router.push("/adaptive-hiring")}
                  className={
                    pathname === "/adaptive-hiring" ? styles.active : ""
                  }
                >
                  <IoMdSettings />
                  {"Adaptive Hiring"}
                </button>
                <button
                  onClick={() => router.push("/flexible-engagement-model")}
                  className={
                    pathname === "/flexible-engagement-model"
                      ? styles.active
                      : ""
                  }
                >
                  {/* <BsArrowRepeat /> */}
                  {"Flexible Model"}
                </button>
              </div>
            </div>

            <div
              className={`${styles.ForServices} ${
                pathname === "/services" ? styles.active : ""
              }`}
            >
              <p onClick={() => router.push("/services")}>Service</p>
              {/* <DownIcon /> */}
              <div
                className={styles.ServiceOptions}
                onClick={(e) => e.stopPropagation()}
              >
                <ServicePopup />
              </div>
            </div>

            <div className={`${styles.developer} `}>
              {HeaderData[language]?.Link3[0]} 
              {/* <DownIcon /> */}
              <div
                className={`${styles.HoverBox} `}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => router.push("/remote-job")}
                  className={pathname === "/remote-job" ? styles.active : ""}
                >
                  <TfiWorld />
                  {HeaderData[language]?.Link3[1]}
                </button>
                <button
                  onClick={() => router.push("/productivity")}
                  className={pathname === "/productivity" ? styles.active : ""}
                >
                  <FaRegClock />
                  {HeaderData[language]?.Link3[2]}
                </button>
              </div>
            </div>

            <Link
              href="/jobs"
              className={pathname === "/jobs" ? styles.active : ""}
            >
              {HeaderData[language]?.Link4}
            </Link>
          </nav>

          <div
            className={`${styles.MobileNav} ${
              openMobileMenu ? styles.Open : ""
            }`}
          >
            <i onClick={() => setOpenMobileMenu(false)}>
              {/* <BackSvg /> */}
            </i>
            <Image
  src={Logo}
  alt="Acrosstek Logo"
  onClick={() => router.push("/")}
  title="Acrosstek Logo"
  loading="eager"
  height={60}
  width={120}
  className={styles.HideImg}
/>

            <div
              className={`${styles.developerH} ${
                activePopMob ? styles.active : ""
              }`}
            >
              {/* <DeveloperMobMenu /> */}
              <span onClick={() => router.push("/")}>{"For Companies"}</span>{" "}
              {/* <DownIcon onClick={handleMobMenu1} /> */}
              <div
                className={`${styles.HoverBox} ${
                  activePopMob ? styles.active : ""
                }`}
                onClick={(e) => e.stopPropagation()}
              ></div>
            </div>

            <Link
              href="/adaptive-hiring"
              className={`${
                pathname === "/adaptive-hiring" ? styles.active : ""
              } ${styles.HidedAnchor} ${activePopMob ? styles.Show : ""}`}
            >
              <FaUsers />
              {"Adaptive Hiring"}
            </Link>
            <Link
              href="/flexible-engagement-model"
              className={`${
                pathname === "/flexible-engagement-model" ? styles.active : ""
              } ${styles.HidedAnchor} ${activePopMob ? styles.Show : ""}`}
            >
              {/* <IoSettingsOutline /> */}
              {"Flexible Model"}
            </Link>

            <Link
              href="/services"
              className={pathname === "/services" ? styles.active : ""}
            >
              {/* <ServiceMobMenu /> */}
              {HeaderData[language]?.Link2}
            </Link>

            <div
              className={`${styles.developerH} ${
                activePopMob1 ? styles.active : ""
              }`}
              onClick={handleMobMenu2}
            >
              {/* <DeveloperMobMenu /> */}
              {HeaderData[language]?.Link3[0]} 
              {/* <DownIcon /> */}
              <div
                className={`${styles.HoverBox} ${
                  activePopMob1 ? styles.active : ""
                }`}
                onClick={(e) => e.stopPropagation()}
              ></div>
            </div>

            <Link
              href="/remote-job"
              className={`${pathname === "/remote-job" ? styles.active : ""} ${
                styles.HidedAnchor
              } ${activePopMob1 ? styles.Show : ""}`}
            >
              <CgRemote />
              {HeaderData[language]?.Link3[1]}
            </Link>
            <Link
              href="/productivity"
              className={`${
                pathname === "/productivity" ? styles.active : ""
              } ${styles.HidedAnchor} ${activePopMob1 ? styles.Show : ""}`}
            >
              <GiGrowth />
              {HeaderData[language]?.Link3[2]}
            </Link>

            <Link
              href="/contact-us"
              className={pathname === "/contact-us" ? styles.active : ""}
            >
              {/* <ContactMobMenu /> */}
              {HeaderData[language]?.Link4Mob}
            </Link>

            <Link
              href="/jobs"
              className={pathname === "/jobs" ? styles.active : ""}
            >
              {/* <JobMobMenu /> */}
              {HeaderData[language]?.Link5Mob}
            </Link>

            <div className={styles.MeetingButtonMob}>
              <Button
                text={HeaderData[language]?.Btns[0]}
                width={21.6125}
                height={4.75}
                onClick={handleClickMeet}
              />
            </div>
          </div>
        </div>

        <div className={styles.ButtonWrapper}>
          <select
            name="language"
            id=""
            className={styles.language}
            value={language}
            onChange={(e) => handleLanguage(e)}
          >
            <option value="English">{HeaderData[language]?.Select[0]}</option>
            <option value="German">{HeaderData[language]?.Select[1]}</option>
            <option value="French">{HeaderData[language]?.Select[2]}</option>
          </select>

          <div className={styles.BtnReqMeeting}>
            <Button
              text={HeaderData[language]?.Btns[0]}
              width={12.6125}
              height={3.25}
              mx={2.5}
              onClick={() =>
                window.open(
                  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ322nmbuoVeVh27ShtxIbkgCtGl_HkVyqQLSkr33r2BhB48fLq_MG0zu2dNolLlRpFOsBqgraR3",
                  "_blank"
                )
              }
            />
          </div>

          <div className={styles.BtnHireDev}>
            <Button
              text={HeaderData[language]?.Btns[1]}
              width={11.6125}
              height={3.25}
              mx={2}
              onClick={() => router.push("/hire-developer")}
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
