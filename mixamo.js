// CHROMEBOOK HOOPS: MIXAMO
// Which files the game uses, and which Mixamo animation plays when. '' = keep the game's own movement.
window.MIXAMO = {
  player: 'mixamo_player.glb?v=1',     // the character
  moves: 'mixamo_moves.glb?v=1',       // the animations
  use: {
    dribble: 'Dribble',                // standing with the ball
    stand: '',                         // standing without the ball
    run: '',                           // running without the ball
    defense: '',                       // guarding someone
    celebrate: '',                     // after a big make
  },
  loop: { Dribble: [0, 0.7] },         // seconds: the part of a clip that repeats
  taller: 0.10,                        // meters he stands up out of the clip's crouch while dribbling
  blend: 9,                            // bigger = snaps into an animation faster
};
