"use client";

import React, { startTransition } from "react";
import Image from "next/image"; // ✅ <-- ADD THIS LINE
import { hire } from "../../PageData/hireData";
import { LiIcon, UploadIcon } from "../../assets/icon";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";
import ValueCoder from "@/Components/Hire/ValueCoder";
import Testimonial from "@/Components/Testimonial/Testimonial";
import ContactSection from "@/Components/ContactSection/ContactSection";

import {
  AlianceBank,
  Catch,
  CheckIcon,
  ClockIcon,
  CroweLogo,
  DevIcon,
  DolorIcon,
  formstack,
  getaround,
  HingeHealth,
  L1,
  lifemd,
  nauto,
  NoteIcon,
  Pine_Labs,
  ReloadIcon,
  SettingIcon,
  ShareIcon,
  SmsIcon,
  StarIcon,
  Sword,
  ThumbIcon,
  userinterviews,
  zight,
} from "../../assets/image";
import styles from "../hire-reactjs-developer/Styles.module.scss";
import Button from "@/Components/Button/Button";
import FAQ from "@/Components/FAQ/FAQ";
import Box from "@/Components/Hire/Box";

function page() {
let dev = "angular";

  return (
    <div className={styles.Hire}>

      <div className={styles.Row1}>
					 <Image
                      src={L1}
                      alt="AdaptiveHiring"
                      // width={500}
                      // height={0}
                      priority 
                      className={styles.bg}
                    />
					<div className={styles.Row1Wrapper}>
						<h1>
							{hire[dev].row1_h1[0]} <span>{hire[dev].row1_h1[1]}</span> {hire[dev].row1_h1[2]}
						</h1>
						<h3>{hire[dev].row1_h3}</h3>

						<h4>{hire[dev].row1_h4_1}</h4>
						<h4>{hire[dev].row1_h4_2}</h4>
						{hire[dev].row1_h4_3 && <h4>{hire[dev].row1_h4_3}</h4>}
						{hire[dev].row1_h4_4 && <h4>{hire[dev].row1_h4_4}</h4>}

						<div className={styles.RowWrapper}>
							{hire[dev].row1_li.map((d, i) => (
								<div key={i} className={styles.TextWrapper}>
									{/* <LiIcon /> */}
									<p>{d}</p>
								</div>
							))}
						</div>
					</div>

          <div className={styles.Row2Wrapper}>
						<h2>Have any questions? </h2>
						<h3>
							We'd <span>love to</span> hear from you.
						</h3>

            {/* <div className={styles.Wrapper}>
							<div className={styles.Input}>
								<input
									type="text"
									placeholder={`${language === "English" ? "Full Name" : "Vollständiger Name"}`}
									value={name}
									onChange={(e) => setName(e.target.value)}
								/>
							</div>

							<div className={styles.rowWrap}>
								<div className={styles.Input}>
									<input
										type="email"
										placeholder={`${language === "English" ? "Email" : " E-Mail"}`}
										value={email}
										onChange={(e) => setEmail(e.target.value)}
									/>
								</div>

								<div className={styles.Input}>
									<input
										type="number"
										placeholder={`${language === "English" ? "Phone Number" : "Telefonnummer"}`}
										value={phone}
										onChange={(e) => setPhone(e.target.value)}
									/>
								</div>
							</div>

							<div className={styles.UploadWrap} onClick={() => fileRef.current.click()}>
								<UploadIcon />
								<p>
									{file
										? file.name
										: language === "English"
										? "Click or drag a file to this area to upload"
										: "Klicken oder ziehen Sie eine Datei in diesen Bereich, um sie hochzuladen."}
								</p>
								<input type="file" ref={fileRef} onChange={(e) => setFile(e.target.files[0])} style={{ display: "none" }} />
							</div>

							<textarea
								placeholder={`${language === "English" ? "Project Brief *" : "Projektübersicht *"}`}
								value={projectBrief}
								onChange={(e) => setProjectBrief(e.target.value)}></textarea>
							<ReCAPTCHA
								sitekey="6LfzmywqAAAAAJbp7bnt203ZrciQ2PI4rkd_pFg_"
								onChange={onChange}
								onExpired={onExpired}
								ref={recaptchaRef}
							/>
						</div> */}

            {/* <div className={styles.Wrapper}>
  <div className={styles.Input}>
    <input type="text" placeholder="Full Name" />
  </div>

  <div className={styles.rowWrap}>
    <div className={styles.Input}>
      <input type="email" placeholder="Email" />
    </div>

    <div className={styles.Input}>
      <input type="number" placeholder="Phone Number" />
    </div>
  </div>

  <div className={styles.UploadWrap}>
  
    <p>Click or drag a file to this area to upload</p>
    <input type="file" style={{ display: "none" }} />
  </div>

  <textarea placeholder="Project Brief *"></textarea>
</div> */}


            <div className={styles.ButtonWrap}>
							<div className={styles.reCaptcha}></div>

							<Button
								// text={`${language === "English" ? "Request A Meeting" : "Ein Meeting anfordern"}`}
                text={"Request A Meeting"}
								width={18.875}
								height={4.3125}
								mx={3}
								// onClick={handelSubmit}
								// disabled={isLoading}
							/>
						</div>
            </div>
            
          
          </div>
          
      <div className={styles.Row2}>
					{/* <img src={L2} alt="L2" loading="lazy" /> */}
					 <Image
                      src={Sword}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
					 <Image
                      src={Catch}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
					 <Image
                      src={lifemd}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
					 <Image
                      src={userinterviews}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
					 <Image
                      src={nauto}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
					 <Image
                      src={getaround}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
				</div>
        <div className={styles.Row3}>
					<h2>
						{hire[dev].row3_h2[0]} &nbsp;
						<span>{hire[dev].row3_h2[1]}</span>&nbsp;
						{hire[dev].row3_h2[2]}
					</h2>

					<h6>{hire[dev].row3_h6}</h6>

					<div className={styles.Row1Wrap}>
						{hire[dev].row3.slice(0, 3).map((item, i) => (
							<div className={styles.BoxWrap} key={i}>
								<div className={styles.Box}>
		
                  <Image
                      src={item?.imgUrl}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h3>{item?.heading}</h3>
									<p>{item?.content}</p>
								</div>
							</div>
						))}

						{/* <div className={styles.BoxWrap}>
						<div className={styles.Box}>
							<img src={Dev2Icon} alt="Dev2Icon" loading="lazy" />
							<h3>Loriem Isum</h3>
							<p>
								Lorem ipsum dolor sLorem ipsum dolor sit amet consectetur. Vulputate laoreet suscipit mi urna eget.it amet
								consectetur. Vulputate laoreet suscipit mi urna eget.
							</p>
						</div>
					</div>
`
					<div className={styles.BoxWrap}>
						<div className={styles.Box}>
							<img src={Dev2Icon} alt="Dev2Icon" loading="lazy" />
							<h3>Loriem Isum</h3>
							<p>
								Lorem ipsum dolor sLorem ipsum dolor sit amet consectetur. Vulputate laoreet suscipit mi urna eget.it amet
								consectetur. Vulputate laoreet suscipit mi urna eget.
							</p>
						</div>
					</div> */}
					</div>

					<div className={styles.Row2Wrap}>
						{hire[dev].row3.slice(3, 6).map((item, i) => (
							<div className={styles.BoxWrap} key={i}>
								<div className={styles.Box}>
									 <Image
                      src={item?.imgUrl}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h3>{item?.heading}</h3>
									<p>{item?.content}</p>
								</div>
							</div>
						))}

						{/* <div className={styles.BoxWrap}>
						<div className={styles.Box}>
							<img src={Dev2Icon} alt="Dev2Icon" loading="lazy" />
							<h3>Loriem Isum</h3>
							<p>
								Lorem ipsum dolor sLorem ipsum dolor sit amet consectetur. Vulputate laoreet suscipit mi urna eget.it amet
								consectetur. Vulputate laoreet suscipit mi urna eget.
							</p>
						</div>
					</div>

					<div className={styles.BoxWrap}>
						<div className={styles.Box}>
							<img src={Dev2Icon} alt="Dev2Icon" loading="lazy" />
							<h3>Loriem Isum</h3>
							<p>
								Lorem ipsum dolor sLorem ipsum dolor sit amet consectetur. Vulputate laoreet suscipit mi urna eget.it amet
								consectetur. Vulputate laoreet suscipit mi urna eget.
							</p>
						</div>
					</div> */}
					</div>
					<div className={styles.Row3Wrap}>
						{hire[dev].row3.slice(6, 8).map((item, i) => (
							<div className={styles.BoxWrap} key={i}>
								<div className={styles.Box}>
									 <Image
                      src={item?.imgUrl}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h3>{item?.heading}</h3>
									<p>{item?.content}</p>
								</div>
							</div>
						))}
					</div>
				</div>
      {hire[dev].row4_h2 && (
					<div className={styles.Row4}>
						<h2>
							{hire[dev].row4_h2[0]} &nbsp;
							<span>{hire[dev].row4_h2[1]}</span>&nbsp;
							{hire[dev].row4_h2[2]}&nbsp;
						</h2>

						<h6>{hire[dev].row4_h6}</h6>

						<div className={styles.ImgWrap}>
						
               <Image src={hire[dev].row4_img}
                      
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
						</div>
					</div>
				)}

      <div className={styles.Row5}>
					<h2>
						{hire[dev].row5_h2[0]} &nbsp;
						<span>{hire[dev].row5_h2[1]}</span>&nbsp;
						{hire[dev].row5_h2[2]}&nbsp;
						<span>{hire[dev].row5_h2[3]}</span>
					</h2>

					<h6>{hire[dev].row5_h6}</h6>

					<div className={styles.Row1Wrap}>
						<Box {...hire[dev].row5[0]} />
						<Box {...hire[dev].row5[1]} />
						<Box {...hire[dev].row5[2]} />
					</div>

					<div className={styles.Row2Wrap}>
						<Box {...hire[dev].row5[3]} />
						<Box {...hire[dev].row5[4]} />
						{hire[dev].row5[5] && <Box {...hire[dev].row5[5]} />}
					</div>
				</div>

      <ValueCoder tech={"angular"} />
      
      <div className={styles.Row6}>
					<h2>
						{hire[dev]?.row6_h2[0]} &nbsp;
						<span>{hire[dev]?.row6_h2[1]}</span>&nbsp;
						{hire[dev]?.row6_h2[2]}&nbsp;
						<span>{hire[dev]?.row6_h2[3]}</span>&nbsp;
						{hire[dev]?.row6_h2[4]}&nbsp;
					</h2>

					<p>{hire[dev]?.row6_h6}</p>

					<div className={styles.Wrapper}>
						<div className={styles.LeftWrapper}>
							<div className={styles.Left}>
								<div className={styles.row}>
									 <Image
                      src={DevIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[0]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={DolorIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[1]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={CheckIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[2]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={ShareIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[3]}</h6>
								</div>
							</div>

							<div className={styles.Left}>
								<div className={styles.row}>
									 <Image
                      src={ReloadIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[4]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={NoteIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[5]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={SmsIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[6]}</h6>
								</div>

								<div className={styles.row}>
									 <Image
                      src={SettingIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
									<h6>{hire[dev]?.row6_li[7]}</h6>
								</div>
							</div>
						</div>

						<div className={styles.RightWrapper}>
							
               <Image
                      src={hire[dev]?.row6_img}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
						</div>
					</div>
				</div>
      	<div className={styles.Row7}>
					<div className={styles.BoxContent}>
						<div className={styles.BoxWrapper}>
							<div className={styles.Box}>
								 <Image
                      src={ClockIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
								<h3>50+ hours</h3>

								<p>Of Engineering Team Time Saved Per Hire On Interviewing.</p>
							</div>
						</div>

						<div className={styles.BoxWrapper}>
							<div className={styles.Box}>
							 <Image
                      src={ThumbIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />
								<h3>97%</h3>

								<p>Engagement Success Rate.</p>
							</div>
						</div>

						<div className={styles.BoxWrapper}>
							<div className={styles.Box}>
								 <Image
                      src={StarIcon}
                      alt="AdaptiveHiring"
                      width={500}
                      height={0}
                      priority 
                    />

								<h3>5 Days</h3>

								<p>To Fill Most Roles, Sometimes Same Day.</p>
							</div>
						</div>
					</div>

					<Button
						text="Hire Your  Remote  Team Now"
						width={29.5}
						height={4.3125}
						mx={5}
						onClick={() => toast("Hire Your  Remote  Team Now")}
					/>
				</div>
         <div className={styles.Row8}>
      <div className={styles.Row8Left}>
        <h2>
          {hire[dev]?.row8_h2[0]}&nbsp;
          <span>{hire[dev]?.row8_h2[1]}</span>&nbsp;
          {hire[dev]?.row8_h2[2]}&nbsp;
          <span>{hire[dev]?.row8_h2[3]}</span>&nbsp;
        </h2>

        <p>{hire[dev]?.row8_h6}</p>

        <div className={styles.LiWrap}>
          <div className={styles.Left}>
            {[0, 1, 2].map((i) => (
              <div key={i} className={styles.Li}>
                {/* <LiIcon /> */}
                 <span>{hire[dev]?.row8_li[i]}</span>
              </div>
            ))}
          </div>

          <div className={styles.Right}>
            {[3, 4, 5].map(
              (i) =>
                hire[dev]?.row8_li[i] && (
                  <div key={i} className={styles.Li}>
                    {/* <LiIcon /> */}
                     <span>{hire[dev]?.row8_li[i]}</span>
                  </div>
                )
            )}
          </div>
        </div>
      </div>

      <div className={styles.Row8Right}>
        <div className={styles.R1}>
          <Image
            src={CroweLogo}
            alt="CroweLogo"
            loading="lazy"
            title="Crowe Logo"
            className="object-contain"
          />
          <Image
            src={Pine_Labs}
            alt="Pine Labs"
            loading="lazy"
            title="Pine Labs"
            className="object-contain"
          />
          <Image
            src={AlianceBank}
            alt="Aliance Bank"
            loading="lazy"
            title="Aliance Bank"
            className="object-contain"
          />
        </div>

        <div className={styles.R1}>
          <Image
            src={formstack}
            alt="Formstack"
            loading="lazy"
            title="Formstack"
            className="object-contain"
          />
          <Image
            src={zight}
            alt="Zight"
            loading="lazy"
            title="Zight"
            className="object-contain"
          />
        </div>

        <div className={styles.R1}>
          <Image
            src={HingeHealth}
            alt="Hinge Health"
            loading="lazy"
            title="Hinge Health"
            className="object-contain"
          />
        </div>
      </div>
    </div>
      <div className={styles.Row9}>
					<FAQ data={hire[dev].faq} />
				</div>

        <div className={styles.Row10}>
					<Testimonial />
				</div>
        {/* <div className={styles.Row11}>
					<ContactSection />
				</div> */}
    </div>
  )
}

export default page