// Nominees: grammy.com, "2027 Grammys Nominations Announced" (16 Nov 2026).
// Song of the Year writers: the same list, matching Third Chair's own post of 4 Dec 2026.
// No social scores are shown anywhere on this page: those numbers live in Third Chair's report.

export const SHOW = Date.UTC(2027, 1, 8, 0, 0, 0); // Sun 7 Feb 2027, 4 pm PT (grammy.com)

export const CATS = [
  {
    key: "record", name: "Record of the Year", short: "Record",
    note: "Goes to the artist and the team behind the recording.",
    list: [
      ["Man I Need", "Olivia Dean"], ["Choosin' Texas", "Ella Langley"], ["I Just Might", "Bruno Mars"],
      ["WHERE IS MY HUSBAND!", "RAYE"], ["the cure", "Olivia Rodrigo"], ["Berghain", "ROSALÍA, Björk, Yves Tumor"],
      ["The Fate of Ophelia", "Taylor Swift"], ["Dracula", "Tame Impala with JENNIE"],
    ],
  },
  {
    key: "song", name: "Song of the Year", short: "Song",
    note: "A songwriters' award. Tap a song to see who wrote it.",
    list: [
      ["Berghain", "ROSALÍA, Björk, Yves Tumor", "Björk Guðmundsdóttir, Noah Goldstein, Jake Miller, Rosalía Vila Tobella, Dylan Wiggins"],
      ["Choosin' Texas", "Ella Langley", "Luke Dick, Miranda Lambert, Ella Langley, Joybeth Taylor"],
      ["the cure", "Olivia Rodrigo", "Daniel Nigro, Olivia Rodrigo"],
      ["hate that i made you love me", "Ariana Grande", "Ariana Grande, Max Martin, Ilya Salmanzadeh"],
      ["I Knew It, I Knew You", "Taylor Swift", "Jack Antonoff, Taylor Swift"],
      ["Man I Need", "Olivia Dean", "Olivia Dean, Tobias Jesso Jr., Zach Nahome"],
      ["Risk it All", "Bruno Mars", "Dernst Emile II, James Fauntleroy, Philip Lawrence, Bruno Mars"],
      ["WHERE IS MY HUSBAND!", "RAYE", "Rachel Keen (RAYE), Mike Sabath"],
    ],
  },
  {
    key: "album", name: "Album of the Year", short: "Album",
    note: "Eight albums. Social picks songs, so whose album travelled furthest?",
    list: [
      ["Lost Weekend", "Phoebe Bridgers"], ["The Art of Loving", "Olivia Dean"], ["Dandelion", "Ella Langley"],
      ["The Romantic", "Bruno Mars"], ["THIS MUSIC MAY CONTAIN HOPE.", "RAYE"],
      ["you seem pretty sad for a girl so in love", "Olivia Rodrigo"], ["LUX", "ROSALÍA"], ["The Life of a Showgirl", "Taylor Swift"],
    ],
  },
  {
    key: "bna", name: "Best New Artist", short: "New Artist",
    note: "The category where social often finds people before radio does.",
    list: [
      ["Angine de Poitrine", ""], ["Geese", ""], ["Ella Langley", ""], ["Slayyyter", ""],
      ["SIENNA SPIRO", ""], ["Don Toliver", ""], ["Remi Wolf", ""], ["The Womack Sisters", ""],
    ],
  },
];

export const WRITERS = CATS[1].list.reduce((n, s) => n + s[2].split(",").length, 0);

// Third Chair's three Grammy posts (Yoav Zimmerman, Dec 2026). Each one's "Next steps" links to
// Third Chair Metadata and a free audit. None links to the Grammys Social Scoreboard.
export const POSTS = [
  { date: "Dec 3", title: "2027 Grammy Best Country Song Nominees: Who Wrote Them?" },
  { date: "Dec 4", title: "2027 Grammy Song of the Year Nominees: Who Wrote Them?" },
  { date: "Dec 5", title: "2027 Grammy Best Rock Song Nominees: Who Wrote Them?" },
];

export const PLAN = [
  { when: "This week", what: "Put the report card under “Next steps” in all three Grammy posts, and swap “Nominee A” on the scoreboard for the real names.", who: "Site" },
  { when: "Mid Dec", what: "Carousel on the company page: Song of the Year is a writers' award, here's who wrote all eight. Last slide: get the scoreboard.", who: "LinkedIn" },
  { when: "Mid Dec", what: "Yoav posts the same idea in his own words, with one thing that surprised the team in the data.", who: "Founder" },
  { when: "Early Jan", what: "Best New Artist post: who owns the songs of the eight newcomers. Same card at the end.", who: "Blog" },
  { when: "Mid Jan", what: "Send one finding from the report to music trade press and two music business newsletters, with the chart as an image.", who: "Press" },
  { when: "Feb 1", what: "“Make your pick before Sunday” post. Ask people to comment who they think social picked.", who: "LinkedIn" },
  { when: "Feb 7", what: "During the show: when each of the big four is announced, post social's pick next to the Academy's pick.", who: "Live" },
  { when: "Feb 8", what: "Recap: how many of the four social got right, and open the full scoreboard to everyone.", who: "All" },
];

export const LOGOS = ["03", "05", "06", "07", "08", "09", "10", "11", "19", "21", "22", "23", "32", "35"];
