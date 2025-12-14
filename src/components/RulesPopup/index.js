import React from 'react';
import Popup from 'reactjs-popup';
import styled from 'styled-components';
import {RiCloseLine} from 'react-icons/ri';

const rulesImgUrl = 'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png';

const ModalContent = styled.div`
  text-align: center;
`;

const RulesPopup = ({onClose}) => (
  <Popup open modal onClose={onClose}>
    <ModalContent>
      <button data-testid="closeButton" onClick={onClose}>
        <RiCloseLine />
      </button>
      <img src={rulesImgUrl} alt="rules" />
    </ModalContent>
  </Popup>
);

export default RulesPopup;
