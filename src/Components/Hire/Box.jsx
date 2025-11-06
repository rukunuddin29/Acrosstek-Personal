import React from "react";
import styles from "./Box.module.scss";

const Box = ({ number, heading, content }) => {
	return (
		<div className={styles.Box}>
			<div className={styles.rr}>{number}</div>

			<div className={styles.BoxWrapper}>
				<div className={styles.BoxInner}>
					<h3>{heading}</h3>
					<p>{content}</p>
				</div>
			</div>
		</div>
	);
};

export default Box;
