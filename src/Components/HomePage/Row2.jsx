'use client';
import React from 'react';
import Image from 'next/image';
import styles from './Row2.module.scss';
import { HomeData } from '@/PageData/HomeData';
import Button from '../Button/Button';
// import HomeHero from '../../assets/image/HomeHero.png';

function Row2() {
	const GlobalSearch1 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF1.gif?alt=media&token=d8d3852e-a1ba-4296-91e8-f636046a1533';
	const GlobalSearch2 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF2.gif?alt=media&token=97fffbcf-1023-40e1-8316-29edd99939b8';
	const GlobalSearch3 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF3.gif?alt=media&token=ca7fb3fa-9df8-46ff-8deb-36622f600b4f';
	const GlobalSearch4 =
		'https://firebasestorage.googleapis.com/v0/b/acrosstek1.appspot.com/o/KrossHire%2FAnimation%2FGIF4.gif?alt=media&token=5bd6ec42-9f67-4475-ac47-9213dafc9461';

	const language = 'English';

	return (
		<div className={styles.Row2}>
			{/* Background Image */}
			{/* <div className={styles.bgWrapper}>
				<Image src={HomeHero} alt="Background" fill className={styles.bgImage} priority />
			</div> */}

			{/* Main Heading */}
			<h2 className={styles.global}>
				{HomeData?.Row2[language]?.h2[0]}{' '}
				<span>{HomeData?.Row2[language]?.h2[1]}</span>{' '}
				{HomeData?.Row2[language]?.h2[2]}
                
			</h2>

			{/* Cards */}
			<div className={styles.ContentWrapper}>
				{[GlobalSearch1, GlobalSearch2, GlobalSearch3, GlobalSearch4].map((gif, i) => (
					<div key={i} className={styles.BoxWrapper}>
						<div className={styles.Box}>
							<div className={styles.rr}>{`0${i + 1}`}</div>
							<h3>{HomeData?.Row2[language]?.[`Content${i + 1}`][0]}</h3>
							<p>{HomeData?.Row2[language]?.[`Content${i + 1}`][1]}</p>
							<img src={gif} alt={`GlobalSearch${i + 1}`} loading="lazy" />
						</div>
					</div>
				))}
			</div>

			{/* Button */}
			<div className={styles.ButtonWrapper}>
				<Button
					text={HomeData?.Row2[language]?.Btn}
					width={22.25}
					height={4.3125}
					mx={5}
					onClick={() => (window.location.href = '/hire-developer')}
				/>
			</div>
		</div>
	);
}

export default Row2;
