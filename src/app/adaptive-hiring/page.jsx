"use client";

import React, { useState } from "react";
import styles from "./AdaptiveHiring.module.scss";

import {
  AdaptiveHiringLogo,
  AH1,
  AH2,
  AH3,
  AH4,
  AH5,
  AH6,
  AH7,
  HighFTC,
  HighTurnOver,
  LimitedCapacity,
  LongHP,
  MSR61,
  PeopleINSeat,
  ScaleUp,
  SkillGaps,
  SlowDeployment,
  SpecializedSkill,
  TimeBasedHire,
} from "../../assets/image";

import Image from "next/image";

import HomeCircleAsset from "../../assets/svg/HomeCircleAsset.svg?react";
import HomeCircleAsset1 from "../../assets/svg/HomeCircleAsset1.svg?react";
import {
  DownArrowIcon,
  Globe,
  Graph,
  Job,
  MoneyBag,
} from "@/assets/svg/svgIndex";
import Button from "@/Components/Button/Button";

function AdaptiveHiringPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeButton, setActiveButton] = useState("Access to Global Talent");

  const handleOpen = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };

  const useCases = [
    {
      title: "Building Tech Teams Faster",
      contents: [
        "Bring in skilled experts when needed",
        "Fill talent gaps without long wait times",
        "Hire without location limits",
      ],
    },
    {
      title: "Saving on Hiring Costs",
      contents: [
        "Avoid high costs of full-time hires",
        "Pay only for the skills you need",
        "Reduce recruitment and onboarding expenses",
      ],
    },
    {
      title: "Speeding Up Product Development",
      contents: [
        "Get specialists for important projects",
        "Launch products faster with expert help",
        "Adjust team size as needs change",
      ],
    },
    {
      title: "Expanding Your Business with Ease",
      contents: [
        "Tap into global talent instantly",
        "Scale operations without hiring delays",
        "Grow into new markets smoothly",
      ],
    },
  ];

  const Cards = [
    {
      title: "Hiring Efficiency",
      hours: "100+hrs",
      p: "Saved Per Hire",
    },
    {
      title: "Project Productivity",
      hours: "33%",
      p: "Faster Completion Time",
    },
    {
      title: "Talent Compliance Risk",
      hours: "$100K",
      p: "Avoided compliance infraction costs",
    },
  ];

  return (
    <div className={styles.AdaptiveHiring}>
      {/* Row 1 */}
      <div className={styles.Row1}>
        <div className={styles.Asset1}>{/* <HomeCircleAsset /> */}</div>
        <div className={styles.Asset2}>{/* <HomeCircleAsset1 /> */}</div>

        <div className={styles.Left}>
          <div className={styles.CompanyButton}>
            <div className={styles.CompanyButtonInner}>
              <h1>Adaptive Hiring</h1>
            </div>
          </div>

          <div className={styles.HireHeading}>
            <h1>
              Beyond Borders : The
              <br />
              <span>Evolution</span> of Tech Hiring
            </h1>
          </div>

          <div className={styles.Para}>
            <p>
              At ACROSSTEK™, we make hiring simple and flexible. Our adaptive
              approach connects you with skilled remote tech talent, helping
              your business grow and scale effortlessly as your needs evolve.
            </p>
          </div>

          <div className={styles.row5}>
            <Button
              text={"Get In Touch"}
              width={20.0625}
              height={4.3125}
              mx={3}
            />
          </div>
        </div>

        <div className={styles.Right}>
          <Image
            src={AdaptiveHiringLogo}
            alt="AdaptiveHiring"
            width={500}
            height={500}
            priority // for above-fold images instead of loading="eager"
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className={styles.Row2}>
        <h2>
          Business <span>Growth</span> Is Stalling Without the{" "}
          <span>Right Talent</span>
        </h2>
        <p>
          To stay competitive, businesses need the right people at the right
          time. Finding skilled professionals shouldn’t be expensive or
          time-consuming.
        </p>

        <div className={styles.Cards}>
          {[
            {
              img: SkillGaps,
              title: "Skill Gaps",
              desc: "Many teams struggle to find experts with the right skills for key projects, slowing progress and innovation.",
            },
            {
              img: LimitedCapacity,
              title: "Limited Capacity",
              desc: "With limited resources, important projects keep getting pushed back, making it harder to meet business goals.",
            },
            {
              img: HighFTC,
              title: "High Hiring Costs",
              desc: "Bringing in full-time employees comes with significant expenses—recruitment, benefits, and paid leave all add up.",
            },
            {
              img: HighTurnOver,
              title: "High Turnover",
              desc: "When employees leave frequently, it disrupts productivity and puts extra pressure on the team.",
            },
            {
              img: LongHP,
              title: "Slow Hiring Process",
              desc: "Finding and onboarding the right talent takes months, delaying projects and making it harder to grow.",
            },
            {
              img: SlowDeployment,
              title: "Slow Deployment",
              desc: "Without the right team, launching new products or expanding into new markets becomes a challenge.",
            },
          ].map((card, i) => (
            <div key={i} className={styles.Card}>
              <i>
                <Image
                  src={card.img}
                  alt="AdaptiveHiring"
                  width={520}
                  height={0}
                  priority // for above-fold images instead of loading="eager"
                />
              </i>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Row 3 */}
      <div className={styles.Row3}>
        <div className={styles.Left}>
          <h2>
            Common use cases for <span>Adaptive Hiring</span>
          </h2>
          {useCases.map((item, i) => (
            <div className={styles.Accordion} key={i}>
              <div className={styles.Top}>
                <h3>{item.title}</h3>
                {/* <DownArrowIcon onClick={() => handleOpen(i)} /> */}
              </div>
              <div
                className={`${styles.Lists} ${
                  activeIndex === i ? styles.Open : ""
                }`}
              >
                {item.contents.map((con, j) => (
                  <div className={styles.List} key={j}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="27"
                      height="27"
                      viewBox="0 0 27 27"
                      fill="none"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M0 13.5C0 9.91958 1.42232 6.4858 3.95406 3.95406C6.4858 1.42232 9.91958 0 13.5 0C17.0804 0 20.5142 1.42232 23.0459 3.95406C25.5777 6.4858 27 9.91958 27 13.5C27 17.0804 25.5777 20.5142 23.0459 23.0459C20.5142 25.5777 17.0804 27 13.5 27C9.91958 27 6.4858 25.5777 3.95406 23.0459C1.42232 20.5142 0 17.0804 0 13.5ZM12.7296 19.278L20.502 9.5616L19.098 8.4384L12.4704 16.7202L7.776 12.8088L6.624 14.1912L12.7296 19.278Z"
                        fill="#FF621F"
                      />
                    </svg>
                    <p>{con}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.Right}>
          <Image
            src={AH1}
            alt="AdaptiveHiring"
            width={500}
            height={0}
            priority 
          />
        </div>
      </div>
      <div className={styles.Row4}>
        <h2>
          <span>Adaptive Hiring : </span> A Smarter Way to Get Work Done
        </h2>
        <p>Lorem ipsum dolor sit amet consectetur. Feugiat maecenas morbi</p>
        <div className={styles.Cards}>
          <div className={styles.Card}>
            <i>
              <Image
                src={TimeBasedHire}
                alt="AdaptiveHiring"
                width={0}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </i>
            <h3>{"Flexible Short-Term Hiring"}</h3>
            <p>
              {
                "Bring in skilled professionals quickly for urgent projects or temporary needs without long-term commitments."
              }
            </p>
          </div>
          <div className={styles.Card}>
            <i>
              <Image
                src={SpecializedSkill}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </i>
            <h3>{"Access to Hard-to-Find Talent"}</h3>
            <p>
              {
                "Easily find specialized experts who are difficult to hire locally and keep a talent pool ready for when you need them."
              }
            </p>
          </div>
          <div className={styles.Card}>
            <i>
              <Image
                src={PeopleINSeat}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </i>
            <h3>{"Faster, Smoother Hiring Process"}</h3>
            <p>
              {
                "Simplify sourcing, vetting, and onboarding so you can get the right people in place without unnecessary delays."
              }
            </p>
          </div>
          <div className={styles.Card}>
            <i>
              <Image
                src={ScaleUp}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </i>
            <h3>{"Scale Your Team as Needed"}</h3>
            <p>
              {
                "Adjust your workforce based on project demands, expanding or reducing team size as business needs evolve."
              }
            </p>
          </div>
        </div>
      </div>

      <div className={styles.Row5}>
        <h2>
          How <span>Adaptive Hiring </span>works : Bringing agile principles to{" "}
          <span>Tech Recruitment</span>
        </h2>
        <div className={styles.Cards}>
          <div className={styles.Row}>
            <div className={styles.Left}>
              <Image
                src={AH2}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h3>
                Identify <span>Projects</span> Needing Attention
              </h3>
              <p>
                Often, essential tasks like system updates or modernizing legacy
                code are postponed due to team limitations, leading to decreased
                productivity. ACROSSTEK™ provides skilled remote developers to
                handle these backlogged projects, allowing your in-house team to
                focus on strategic initiatives.
              </p>
            </div>
          </div>

          <div className={styles.Row}>
            <div className={styles.Left}>
              <Image
                src={AH3}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h3>
                Determine Required <span>Skills</span> and Duration
              </h3>
              <p>
                When critical tech initiatives demand more expertise than your
                current staff can provide, ACROSSTEK™ helps pinpoint the
                necessary skills and project timelines. We supply the right
                technologists for the exact duration you need, ensuring project
                success without long-term commitments.
              </p>
            </div>
          </div>

          <div className={styles.Row}>
            <div className={styles.Left}>
              <Image
                src={AH4}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h3>
                Match <span>Talent</span> to Your Needs
              </h3>
              <p>
                Every tech project has unique requirements. Our experts
                collaborate with you to scope out your projects, aligning talent
                skill sets, costs, and durations to ensure optimal outcomes.
                With a global pool of top-tier remote developers, we match you
                with professionals who fit your specific needs.
              </p>
            </div>
          </div>

          <div className={styles.Row}>
            <div className={styles.Left}>
              <Image
                src={AH5}
                alt="AdaptiveHiring"
                width={520}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h3>
                Adapt <span>Swiftly</span> as Priorities Evolve
              </h3>
              <p>
                In today's fast-paced business environment, agility is key.
                ACROSSTEK™'s flexible staffing model allows you to scale your
                team up or down as priorities shift. Access on-demand talent to
                fill critical skill gaps or adjust resources as workloads
                fluctuate, keeping your projects on track and your business
                competitive.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.Row6}>
        <h2>
          ACROSSTEK™ Simplifies <span>Adaptive</span> Hiring
        </h2>

        <div className={styles.Buttons}>
          <button
            className={
              activeButton === "Access to Global Talent" ? styles.Active : ""
            }
            onClick={() => setActiveButton("Access to Global Talent")}
          >
            {/* <Globe /> */}
            <p>Access to Global Talent</p>
          </button>
          <button
            className={activeButton === "Smart Spending" ? styles.Active : ""}
            onClick={() => setActiveButton("Smart Spending")}
          >
            {/* <MoneyBag />  */}
            <p>Smart Spending</p>
          </button>
          <button
            className={
              activeButton === "Rapid Talent Integration" ? styles.Active : ""
            }
            onClick={() => setActiveButton("Rapid Talent Integration")}
          >
            {/* <Job />  */}
            <p>Rapid Talent Integration</p>
          </button>
          <button
            className={
              activeButton === "Flexible Team Scaling" ? styles.Active : ""
            }
            onClick={() => setActiveButton("Flexible Team Scaling")}
          >
            {/* <Graph />  */}
            <p>Flexible Team Scaling</p>
          </button>
        </div>

        {activeButton === "Access to Global Talent" && (
          <div className={styles.Card}>
            <div className={styles.Left}>
              <Image
                src={AH7}
                alt="AdaptiveHiring"
                width={480}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h4>Access to Global Talent</h4>
              <p>
                At ACROSSTEK™, we connect you with top-tier professionals from
                around the world, including emerging tech hubs in India, Africa,
                and Latin America. Our extensive network spans 100+ countries,
                ensuring you have access to the right skills to drive
                innovation, no matter where you are.
              </p>
            </div>
          </div>
        )}
        {activeButton === "Smart Spending" && (
          <div className={styles.Card}>
            <div className={`${styles.Left} ${styles.Image1}`}>
              <Image
                src={AH6}
                alt="AdaptiveHiring"
                width={480}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h4>Cost optimization</h4>
              <p>
                At ACROSSTEK™, we understand the importance of making every
                dollar count. That's why we offer flexible solutions that let
                you access the specific skills you need, exactly when you need
                them. Our adaptable approach means you can quickly respond to
                changing business needs without unnecessary expenses. With
                ACROSSTEK™, you're not just saving money; you're investing
                wisely in your company's future.
              </p>
            </div>
          </div>
        )}
        {activeButton === "Rapid Talent Integration" && (
          <div className={styles.Card}>
            <div className={styles.Left}>
              <Image
                src={AH7}
                alt="AdaptiveHiring"
                width={480}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h4>Rapid Talent Integration</h4>
              <p>
                At ACROSSTEK™, we recognise that when your business needs to
                innovate, timing is everything. That's why we offer a pool of
                fully certified professionals ready to join your team in just a
                few days. This swift onboarding process helps you tackle urgent
                projects without delay. Our flexible approach means we can
                quickly adjust the number of experts supporting your
                initiatives, effectively reducing backlogs and speeding up
                project completion by up to 33%.
              </p>
            </div>
          </div>
        )}
        {activeButton === "Flexible Team Scaling" && (
          <div className={styles.Card}>
            <div className={`${styles.Left} ${styles.Image2}`}>
              <Image
                src={MSR61}
                alt="AdaptiveHiring"
                width={350}
                height={0}
                priority // for above-fold images instead of loading="eager"
              />
            </div>
            <div className={styles.Right}>
              <h4>Flexible Team Scaling</h4>
              <p>
                At ACROSSTEK™, we know that business needs can change quickly.
                That's why we offer a flexible approach to help you easily
                adjust your team size. Whether you need to add more members for
                a big project or reduce the team when things slow down, we've
                got you covered. This flexibility means you can handle changes
                confidently, keeping your operations running smoothly without
                extra costs.
              </p>
            </div>
          </div>
        )}
      </div>

      <div className={styles.Row7}>
        <h2>
          Unlock <span>Business Growth</span> with Adaptive Hiring
        </h2>
        <p>
          A recent Forrester Consulting study highlights how ACROSSTEK™'s
          adaptive hiring model delivers a 97% return on investment (ROI) over
          three years. By leveraging ACROSSTEK™'s global talent network,
          companies can accelerate their hiring processes by 66% and reduce
          project timelines by 33%, leading to significant cost savings and
          increased revenue.
        </p>

        <Button text={"Get In Touch"} width={20.0625} height={4.3125} mx={3} />

        <div className={styles.Cards}>
          {Cards?.map((card, i) => (
            <div className={styles.Card} key={i}>
              <h4>{card?.title}</h4>
              <h5>{card?.hours}</h5>
              <p>{card?.p}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.Row8}>
        <div className={styles.Left}>
          <div className={styles.Col}>
            <p>Get Started</p>
            <h3>Partner with ACROSSTEK™ to Build Your Future Tech Team</h3>
            <Button text={"Hire Now"} width={11.6125} height={3.25} mx={1.2} />
          </div>
        </div>
        <div className={styles.Right}>
          <div className={styles.Col}>
            <p>SCHEDULE A CALL </p>
            <h3>
              We’re here to help. Please let us know how we can assist you
              further.
            </h3>
            <Button
              text={"SCHEDULE NOW"}
              width={11.6125}
              height={3.25}
              mx={1.2}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdaptiveHiringPage;
