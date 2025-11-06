"use client";

import React, { lazy, useRef, useState } from "react";
import Image from "next/image";
// import ReCAPTCHA from "react-google-recaptcha";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
import { ContactImage } from "../../assets/image";
// import axios from "../../components/Hooks/axios";
import styles from "./Style.module.scss";
 
import Button from "../Button/Button";

const ContactSection = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [skills, setSkills] = useState("");
	const [writeSomething, setWriteSomething] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const [verified, setVerified] = useState(false);
	const recaptchaRef = useRef(null);

	// const { language } = useSelector((state) => state.temp);
	const language = "English"; // temporary fallback

	const handelSubmit = () => {
		if (name === "" || email === "" || phone === "" || skills === "")
			// return toast.warn("Please fill all fields !!");
			return alert("Please fill all fields !!");

		if (!verified)
			// return toast.warn("Please Verify the recaptcha !!");
			return alert("Please verify the recaptcha !!");

		setIsLoading(true);

		// const raw = {
		// 	name,
		// 	email,
		// 	phone,
		// 	skills,
		// 	writeSomething,
		// 	type: "contact",
		// };

		// axios
		// 	.post(`/contact_hire/create`, raw)
		// 	.then(({ data }) => {
		// 		setIsLoading(false);
		// 		toast.success("Your response sent successfully !!");
		// 		setName("");
		// 		setEmail("");
		// 		setPhone("");
		// 		setSkills("");
		// 		setWriteSomething("");
		// 		recaptchaRef.current.reset();
		// 		setVerified(false);
		// 	})
		// 	.catch(({ response }) => {
		// 		console.log("Error => ", response);
		// 	});

		setTimeout(() => {
			setIsLoading(false);
			alert("Form submitted successfully (mocked)!");
			setName("");
			setEmail("");
			setPhone("");
			setSkills("");
			setWriteSomething("");
			recaptchaRef.current.reset();
			setVerified(false);
		}, 1000);
	};

	function onChange(value) {
		setVerified(true);
	}
	function onExpired() {
		setVerified(false);
	}

	return (
		<div className={styles.ContactSection}>
			<div className={styles.LeftSection}>
				<Image
					src={ContactImage}
					alt="ContactImage"
					loading="lazy"
					height={500}
					width={500}
					title="contactUs"
				/>
			</div>

			<div className={styles.RightSection}>
				<div className={styles.MobHead}>
					<h2>
						We Would <span>Love To</span> Hear From You
					</h2>
				</div>

				<div className={styles.Inner}>
					<input
						type="text"
						placeholder={
							language === "English"
								? "Full Name"
								: language === "German"
								? "Vollständiger Name"
								: "Full Name"
						}
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>

					<input
						type="email"
						placeholder="Email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>

					<input
						type="number"
						placeholder={
							language === "English"
								? "Phone Number"
								: language === "German"
								? "Telefonnummer"
								: "Phone Number"
						}
						value={phone}
						onChange={(e) => setPhone(e.target.value)}
					/>

					<input
						type="text"
						placeholder={
							language === "English"
								? "Skills"
								: language === "German"
								? "Fähigkeiten"
								: "Skills"
						}
						value={skills}
						onChange={(e) => setSkills(e.target.value)}
					/>

					<textarea
						placeholder={
							language === "English"
								? "Write Something"
								: language === "German"
								? "Schreiben Sie etwas."
								: "Write Something"
						}
						value={writeSomething}
						onChange={(e) => setWriteSomething(e.target.value)}
					></textarea>

					<div className={styles.Recaptcha}>
						{/* <ReCAPTCHA
							sitekey="6LfzmywqAAAAAJbp7bnt203ZrciQ2PI4rkd_pFg_"
							onChange={onChange}
							onExpired={onExpired}
							ref={recaptchaRef}
						/> */}
					</div>

					<div className={styles.btnWrap}>
						<Button
							text={
								language === "English"
									? "Submit"
									: language === "German"
									? "Absenden"
									: "Submit"
							}
							width={18.875}
							height={4.3125}
							mx={3}
							onClick={handelSubmit}
							disabled={isLoading}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ContactSection;
