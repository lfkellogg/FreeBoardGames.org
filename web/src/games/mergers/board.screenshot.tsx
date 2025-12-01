import React from 'react';
import { ReactScreenshotTest } from 'react-screenshot-test';
// import "./global.css";
// import css from './Board.module.css';
import { GameMode } from '../../gamesShared/definitions/mode';
import { Board } from './board';
import { Client } from 'boardgame.io/client';
import { MergersGame } from './game';
import MyDocument from 'pages/_document';

const client = Client({
  game: MergersGame,
  numPlayers: 3,
  playerID: '0',
});

const state0 = client.store.getState();

class TestBoard extends Board {
  render() {
    return (
      <MyDocument>
        <Board
          {...{
            ...this.props,
            gameArgs: {
              gameCode: 'mergers',
              mode: GameMode.OnlineFriend,
              players: [
                { playerID: 0, name: 'player0', roomID: '' },
                { playerID: 1, name: 'player1', roomID: '' },
                { playerID: 2, name: 'player2', roomID: '' },
              ],
            },
          }}
        />
      </MyDocument>
    );
  }
}

describe('screenshots', () => {
  ReactScreenshotTest.create('Mergers Board')
    .viewport('Desktop', {
      width: 1024,
      height: 768,
    })
    .viewport('Short', {
      width: 1024,
      height: 400,
    })
    .viewport('iPhone X', {
      width: 375,
      height: 812,
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
      isLandscape: false,
    })
    .shoot('game start', <TestBoard G={state0.G} ctx={state0.ctx} moves={client.moves} playerID="0" />)
    .run();
});
