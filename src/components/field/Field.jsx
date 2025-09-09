import { makeMove } from '@/redux/actions';
import { selectBoard, selectWinnerLine } from '@/redux/selectors';
import PropTypes from 'prop-types';
import { Component } from 'react';
import { connect } from 'react-redux';

class FieldContainer extends Component {
	render() {
		const { board, winnerLine, onClick } = this.props;

		return (
			<div className="grid grid-cols-3 gap-9 mt-6">
				{board.map((item, index) => (
					<div
						key={index}
						className={`aspect-square bg-[#43115b] flex items-center justify-center text-2xl border border-[#b23eeb] cursor-pointer rounded-xl font-cursive ${
							winnerLine?.includes(index) && '!text-[#ff00dd]'
						}
						${item === 'X' ? 'text-[#48d2fe]' : 'text-[#e2be00]'}`}
						onClick={() => onClick(index)}
					>
						{item}
					</div>
				))}
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	board: selectBoard(state),
	winnerLine: selectWinnerLine(state),
});

const mapDispatchToProps = (dispatch) => ({
	onClick: (index) => dispatch(makeMove(index)),
});

FieldContainer.propTypes = {
	board: PropTypes.arrayOf(PropTypes.string).isRequired,
	winnerLine: PropTypes.arrayOf(PropTypes.number),
	onClick: PropTypes.func.isRequired,
};

export const Field = connect(mapStateToProps, mapDispatchToProps)(FieldContainer);
