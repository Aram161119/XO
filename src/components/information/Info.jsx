import PropTypes from 'prop-types';
import { Component } from 'react';
import styles from './Info.module.css';
export class Info extends Component {
	render() {
		const { text, currentPlayer } = this.props;

		return (
			<p className={`${styles.infoText} ${styles[`${currentPlayer}_infoText`]}`}>
				{text}
			</p>
		);
	}
}

Info.propTypes = {
	text: PropTypes.string,
	currentPlayer: PropTypes.string,
};
