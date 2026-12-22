// Created by Tejas — https://github.com/Tejas-pr/claude-editing-style (Apache-2.0; keep this notice, see NOTICE)
// style-12 Green: the whole edit is this file. Times are seconds in cut.mov. Delete any block you don't need.
// Rule: every change happens ON the word that asks for it. Nothing appears for no reason.
window.SCENE = {
  // dur: 9,                                   // default = length of the take
  green: '#0bbd41',                            // colour of the wall behind the cards
  accent: '#ffe92e',                           // caption colour of the word being said
  title: { a: 'CAN AI', b: 'EDIT THIS?', color: '#0a9c36', out: 2.2 },   // on frame 1, above the head
  wall: { kicks: [1.0], pause: 3.0 },          // fast scrolls on words; everything freezes at `pause`
  sticker: { at: .6, out: 8.6, top: 'HELLO', sub: 'my name is', text: 'Your Name', color: '#d8352a' },
  prompt: { at: 2.3, out: 7.2, placeholder: 'Ask Claude…', lines: [      // [typing starts, typing ends, text]
    [2.6, 3.3, 'edit my video'], [4.0, 4.9, 'add a nice background'] ] },
  outline: 3.0,                                // white cut-out line around you while you are "being edited"
  tear: 3.4,                                   // the green (and the wall) rips into strips and falls
  world: { at: 5.2, from: [880, 640], night: [7.0, 1.2] },   // opens from this point (your raised hand, 1080x1920 units).
                                               // default = drawn sunset sea; or src:'my-photo.jpg', or dir:'my-frames', n:240 (0001.jpg …)
  // outfit: { at: 6.2, on: 8.2 },             // drawn armor flies on piece by piece, the core lights up at `on`
  captions: [                                  // [start, 'TEXT', [when each word is said], { end, big }]
    [.1, 'HI EVERYONE', [.1, .4]], [1.0, 'WATCH THIS VIDEO', [1.0, 1.3, 1.6]], [3.0, 'EDIT MY VIDEO', [3.0, 3.3, 3.6]],
    [4.8, 'NICE BACKGROUND', [4.8, 5.1], { end: 6.6 }], [8.0, 'DONE', [8.0], { big: 1 }] ],
};
