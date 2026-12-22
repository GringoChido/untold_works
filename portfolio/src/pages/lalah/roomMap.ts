// Coordinates reference the untouched 1500 × 1000 source image.
// Numbering follows page 2 of the supplied website mockup.
export const destinations = [
  {
    id: 'contact',
    number: '01',
    label: 'Contact us',
    object: 'the figurine',
    x: 715,
    y: 162,
    w: 73,
    h: 96,
    path: 'M720 220 L726 191 L739 177 L749 163 L762 172 L770 185 L779 199 L783 224 L773 244 L752 252 L733 240 Z',
  },
  {
    id: 'socials',
    number: '02',
    label: 'Socials & sign up',
    object: 'the sculpture',
    x: 512,
    y: 0,
    w: 50,
    h: 116,
    path: 'M521 0 L545 0 L549 32 L558 70 L558 114 L545 114 L541 90 L532 89 L528 114 L514 114 L514 77 L523 39 Z',
  },
  {
    id: 'bio',
    number: '03',
    label: 'Bio',
    object: 'the books',
    x: 490,
    y: 542,
    w: 100,
    h: 93,
    path: 'M491 545 L589 549 L589 633 L491 633 Z',
  },
  {
    id: 'music',
    number: '04',
    label: 'Music',
    object: 'the records',
    x: 607,
    y: 138,
    w: 81,
    h: 91,
    path: 'M608 140 L688 141 L688 226 L608 226 Z',
  },
  {
    id: 'videos',
    number: '05',
    label: 'Music videos',
    object: 'the neon light',
    x: 839,
    y: 0,
    w: 230,
    h: 115,
    path: 'M877 0 L1024 0 L1067 113 L849 113 Z',
  },
  {
    id: 'tour',
    number: '06',
    label: 'Tour',
    object: 'the speaker',
    x: 474,
    y: 252,
    w: 132,
    h: 276,
    path: 'M476 254 L603 254 L603 380 L575 411 L592 454 L604 481 L604 525 L475 525 Z',
  },
  {
    id: 'merch',
    number: '07',
    label: 'Merch',
    object: 'the turntable',
    x: 819,
    y: 514,
    w: 178,
    h: 60,
    path: 'M829 520 L968 515 L991 530 L995 569 L819 569 L819 541 Z',
  },
] as const;

// The amplifier above the right-hand records is distinct from the Tour speaker.
export const inspirationObject = {
  id: 'inspiration',
  label: 'Album inspiration',
  object: 'the amplifier',
  x: 1040,
  y: 260,
  w: 198,
  h: 72,
  path: 'M1045 266 L1228 266 L1235 323 L1040 326 Z',
} as const;

// The two shelves of records directly below the amplifier in the supplied room.
export const playlistObject = {
  id: 'playlist',
  label: 'Chicago playlist',
  x: 1000,
  y: 337,
  w: 290,
  h: 188,
  path: 'M1003 341 L1239 340 L1285 422 L1285 520 L1003 520 Z',
} as const;

export const portraitMask =
  'M668 270 Q661 264 671 247 L683 229 Q706 221 737 229 L750 232 Q769 230 780 248 L785 282 L775 307 Q777 326 772 346 L783 357 L790 408 L793 451 L803 491 L817 548 L831 567 Q838 574 832 587 L822 604 L809 607 L797 596 L790 583 L781 570 L774 570 L763 604 L754 647 L740 693 L721 729 L711 764 L703 797 L692 829 L680 848 L670 869 L669 888 Q653 904 632 890 L625 893 Q603 913 591 891 L584 865 L578 849 L587 829 L593 800 L598 765 L600 729 L599 702 L596 673 L599 640 L606 596 L615 537 L613 505 L609 489 L600 482 L593 466 L582 445 Q568 423 578 407 L594 391 L613 379 L636 365 L641 343 L642 316 L655 292 Z';
export const playlistURL = 'https://open.spotify.com/playlist/0uE7EyqOtgqlZzJLQZ36H9';
export const listenURL = 'https://srgils.lnk.to/MadeInChicago';
