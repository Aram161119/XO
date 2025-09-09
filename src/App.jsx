import { RESET_GAME } from '@/redux/actions';
import PropTypes from 'prop-types';
import { Component } from 'react';
import { connect } from 'react-redux';
import styles from './App.module.css';
import { Field } from './components/field/Field';
import { Info } from './components/information/Info';
import { selectCurrentPlayer, selectIsDraw, selectWinner } from './redux/selectors';

class AppContainer extends Component {
	render() {
		const { winner, isDraw, currentPlayer, startNewGame } = this.props;

		const status = winner
			? `Winner: ${winner}`
			: isDraw
				? 'Draw!'
				: `Next player: ${currentPlayer}`;

		return (
			<div className={styles.rootContainer}>
				<p className={styles.rootParagraph}>
					Tic <span style={{ color: '#e2be00' }}>Tac</span> toe
				</p>
				<div className={styles.container}>
					<Info text={status} currentPlayer={currentPlayer} />
					<Field />
					<button className={styles.button} onClick={startNewGame}>
						Start new game
					</button>
				</div>
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	winner: selectWinner(state),
	isDraw: selectIsDraw(state),
	currentPlayer: selectCurrentPlayer(state),
});

const mapDispatchToProps = (dispatch) => ({
	startNewGame: () => dispatch(RESET_GAME),
});

AppContainer.propTypes = {
	winner: PropTypes.string,
	isDraw: PropTypes.bool.isRequired,
	currentPlayer: PropTypes.string.isRequired,
	startNewGame: PropTypes.func.isRequired,
};

export const App = connect(mapStateToProps, mapDispatchToProps)(AppContainer);
