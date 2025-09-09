import PropTypes from 'prop-types';
import { Component } from 'react';
export class Info extends Component {
	render() {
		const { text, currentPlayer } = this.props;

		return (
			<p
				className={`w-max m-0 text-black text-[24px] px-2 py-3 rounded-lg font-bold font-cursive ${currentPlayer === 'X' ? 'bg-[#48d2fe]' : 'bg-[#e2be00]'}`}
			>
				{text}
			</p>
		);
	}
}

Info.propTypes = {
	text: PropTypes.string,
	currentPlayer: PropTypes.string,
};
