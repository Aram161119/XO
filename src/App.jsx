import { RESET_GAME } from '@/redux/actions';
import PropTypes from 'prop-types';
import { Component } from 'react';
import { connect } from 'react-redux';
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
			<div className="absolute top-0 left-0 w-full h-full flex justify-center bg-[#5a1e76] ">
				<p className="absolute top-0 left-24 text-6xl text-cyan-400 font-cursive">
					Tic <span className="text-[#e2be00]">Tac</span> toe
				</p>
				<div className="w-[400px] text-center h-max mt-16 d-flex flex-direction-column px-12 py-6 bg-[#2b0040] rounded-[23px] border-[#b23eeb]">
					<Info text={status} currentPlayer={currentPlayer} />
					<Field />
					<button
						className="mt-9 p-4 rounded-[16px] font-cursive font-bold text-2xl bg-[#e2be00] text-black cursor-pointer border border-[#4a4735] hover:bg-[#ffea7a]"
						onClick={startNewGame}
					>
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
