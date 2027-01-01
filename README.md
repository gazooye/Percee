# Percée

A pawn race for two, on a wooden board. Play it at https://gazooye.github.io/Percee/

The whole game is in `index.html`. The small `sw.js` beside it only shows notifications. There is nothing to build or install.

## Games

- **Percée**: the game of Breakthrough, with optional pushes, en passant and other goals (several pawns across, an instant advantage, or the most pawns across)
- **Othello**
- **Ataxx**
- **Sygo**: a Go variant by Christian Freeling, where captured stones change colour

Each game offers several board sizes.

## Ways to play

- Two players on one touch screen
- Against the computer: easy, medium or hard
- Online with a friend: tap **New**, choose **Friend online**, then send the link. Either player can start another game without a new invite.
- Autoplay: watch the computer play both sides

Online play uses [PeerJS](https://peerjs.com), loaded from a CDN only when it is needed. It connects the two browsers through the public PeerJS server.
