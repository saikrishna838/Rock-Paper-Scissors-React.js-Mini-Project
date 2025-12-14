import React from 'react';
import styled from 'styled-components';

const ResultContainer = styled.div``;
const ResultText = styled.p``;
const PlayAgainButton = styled.button``;

const GameResultView = ({score, yourChoice, opponentChoice, result, onPlayAgain, choicesList}) => {
  const your = choicesList.find(c => c.id === yourChoice);
  const opp = choicesList.find(c => c.id === opponentChoice);

  return (
    <ResultContainer>
      <h1>Rock Paper Scissors</h1>
      <p>Score</p>
      <p style={{fontFamily: 'Roboto'}}>{score}</p>
      <div>
        <div>
          <img src={your.imageUrl} alt="your choice" />
          <p>Your Choice</p>
        </div>
        <div>
          <img src={opp.imageUrl} alt="opponent choice" />
          <p>Opponent Choice</p>
        </div>
      </div>
      <ResultText>{result}</ResultText>
      <PlayAgainButton onClick={onPlayAgain}>PLAY AGAIN</PlayAgainButton>
    </ResultContainer>
  );
};

export default GameResultView;
