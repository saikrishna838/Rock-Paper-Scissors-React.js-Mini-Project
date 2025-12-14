import React, {useState} from 'react';
import styled, {createGlobalStyle} from 'styled-components';
import PlayingView from './components/PlayingView';
import GameResultView from './components/GameResultView';
import RulesPopup from './components/RulesPopup';
import './App.css';

const choicesList = [
  {id: 'ROCK', imageUrl: 'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png'},
  {id: 'SCISSORS', imageUrl: 'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png'},
  {id: 'PAPER', imageUrl: 'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png'},
];

const GlobalStyle = createGlobalStyle`
  body { font-family: 'Roboto', sans-serif; }
`;

const AppContainer = styled.div`
  text-align: center;
  padding: 20px;
`;

const App = () => {
  const [score, setScore] = useState(0);
  const [currentView, setCurrentView] = useState('PLAYING'); // or 'RESULT'
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [opponentChoice, setOpponentChoice] = useState(null);
  const [result, setResult] = useState('');
  const [showRules, setShowRules] = useState(false);

  const determineResult = (your, opponent) => {
    if (your === opponent) return 'IT IS DRAW';
    if (
      (your === 'ROCK' && opponent === 'SCISSORS') ||
      (your === 'SCISSORS' && opponent === 'PAPER') ||
      (your === 'PAPER' && opponent === 'ROCK')
    ) return 'YOU WON';
    return 'YOU LOSE';
  };

  const onClickChoice = (choice) => {
    const randomChoice = choicesList[Math.floor(Math.random() * choicesList.length)];
    const res = determineResult(choice, randomChoice.id);
    setSelectedChoice(choice);
    setOpponentChoice(randomChoice.id);
    setResult(res);
    if (res === 'YOU WON') setScore(prev => prev + 1);
    else if (res === 'YOU LOSE') setScore(prev => prev - 1);
    setCurrentView('RESULT');
  };

  const onPlayAgain = () => {
    setCurrentView('PLAYING');
  };

  return (
    <AppContainer>
      <GlobalStyle />
      {currentView === 'PLAYING' && (
        <PlayingView
          choicesList={choicesList}
          score={score}
          onClickChoice={onClickChoice}
          onShowRules={() => setShowRules(true)}
        />
      )}
      {currentView === 'RESULT' && (
        <GameResultView
          score={score}
          yourChoice={selectedChoice}
          opponentChoice={opponentChoice}
          result={result}
          onPlayAgain={onPlayAgain}
          choicesList={choicesList}
        />
      )}
      {showRules && (
        <RulesPopup onClose={() => setShowRules(false)} />
      )}
    </AppContainer>
  );
};

export default App;
