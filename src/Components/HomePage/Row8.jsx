'use client';
import React from 'react';
import Image from 'next/image';
import styles from './Row8.module.scss';
import Button from '../Button/Button';

function Row8() {
	const GlobalSearch1 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF1.gif?alt=media&token=d8d3852e-a1ba-4296-91e8-f636046a1533';
	const GlobalSearch2 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF2.gif?alt=media&token=97fffbcf-1023-40e1-8316-29edd99939b8';
	const GlobalSearch3 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF3.gif?alt=media&token=ca7fb3fa-9df8-46ff-8deb-36622f600b4f';
	const GlobalSearch4 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF4.gif?alt=media&token=5bd6ec42-9f67-4475-ac47-9213dafc9461';

	// Internal card data
	const cardData = [
		{
			img: GlobalSearch1,
			title: 'Communication Check',
			desc: 'We assess English Skills and how well candidates communicate with others.',
		},
		{
			img: GlobalSearch2,
			title: 'Skill Evaluation',
			desc: 'We conduct tests to measure technical knowledge and problem-solving abilities.',
		},
		{
			img: GlobalSearch3,
			title: 'Interviews With Experts',
			desc: "Our specialists engage in detailed interviews to understand the candidate's expertise",
		},
		{
			img: GlobalSearch4,
			title: 'Practical Project',
			desc: 'Candidates complete a one-week project to demonstrate their skills in a real-world setting.',
		},
	];

	return (
		<div className={styles.Row2}>
			<div className={styles.textwrapper}>
				<h2>
					From <span>Expert to Expert: A Smarter Hiring Process</span>
				</h2>

				<div className={styles.btnWrapper}>
					<Button
						text="Hire a Top Developer"
						width={22.25}
						height={4.3125}
						mx={5}
						onClick={() => (window.location.href = '/hire-developer')}
					/>
					<p>7 Days No-Risk Trial, Pay Only If Satisfied</p>
				</div>
			</div>

			<div className={styles.ContentWrapper}>
				{cardData.map((card, i) => (
					<div key={i} className={styles.BoxWrapper}>
						<div className={styles.Box}>
							<div className={styles.rr}>{`0${i + 1}`}</div>
							<img src={card.img} alt={card.title} loading="lazy" />
							<h3>{card.title}</h3>
							<p>{card.desc}</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default Row8;
