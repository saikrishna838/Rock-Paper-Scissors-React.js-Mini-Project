import React from 'react';
import styled from 'styled-components';
import Popup from 'reactjs-popup';

const Heading = styled.h1``;
const ScoreText = styled.p``;
const ScoreNumber = styled.p`
  font-family: 'Roboto', sans-serif;
`;

const ButtonWrapper = styled.div`
  margin: 20px;
`;

const ChoiceButton = styled.button`
  margin: 10px;
`;

const PlayingView = ({choicesList, score, onClickChoice, onShowRules}) => (
  <div>
    <Heading>Rock Paper Scissors</Heading>
    <ScoreText>Score</ScoreText>
    <ScoreNumber>{score}</ScoreNumber>
    <ButtonWrapper>
      {choicesList.map(choice => (
        <ChoiceButton
          key={choice.id}
          data-testid={`${choice.id.toLowerCase()}Button`}
          onClick={() => onClickChoice(choice.id)}
        >
          <img src={choice.imageUrl} alt={choice.id} />
        </ChoiceButton>
      ))}
    </ButtonWrapper>
    <button onClick={onShowRules}>Rules</button>
  </div>
);

export default PlayingView;
