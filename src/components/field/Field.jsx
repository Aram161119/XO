import { makeMove } from '@/redux/actions';
import { selectBoard, selectWinnerLine } from '@/redux/selectors';
import PropTypes from 'prop-types';
import { Component } from 'react';
import { connect } from 'react-redux';
import styles from './Field.module.css';

class FieldContainer extends Component {
	render() {
		const { board, winnerLine, onClick } = this.props;

		return (
			<div className={styles.root}>
				{board.map((item, index) => (
					<div
						key={index}
						className={`${styles.fieldItem} ${styles[`${item}_fieldItem`]} ${
							winnerLine?.includes(index) && styles.winner
						}`}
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
