const weeklyResults = [
  {
    week: 1,
    date: "2026-10-01",
    displayDate: "October 1, 2026",
    phase: "regular",
    byeTeam: 2,

    games: [
      {
        draw: "early",
        sheet: 1,
        teamA: 7,
        teamB: 6,
        winner: 7,
        resultType: "win"
      },

      {
        draw: "early",
        sheet: 2,
        teamA: 1,
        teamB: 8,
        winner: 8,
        resultType: "win"
      },

      {
        draw: "early",
        sheet: 3,
        teamA: 10,
        teamB: 3,
        winner: 10,
        resultType: "win"
      },

      {
        draw: "late",
        sheet: 1,
        teamA: 9,
        teamB: 11,
        winner: 11,
        resultType: "win"
      },

      {
        draw: "late",
        sheet: 2,
        teamA: 4,
        teamB: 5,
        winner: 5,
        resultType: "win"
      }
    ],

    teamNortham: {
      opponent: 6,
      result: "W",
      teamScore: 7,
      opponentScore: 3,
      ends: 7,
      draw: "early",
      time: "7:00 PM",
      sheet: 1,
      rockColor: "Red",
      lineup: [
        "Dallas",
        "Tom",
        "Mike"
      ],
      notes: "Close game until we had a steal of 3 in the 7th end."
    }
  },

  {
    week: 2,
    date: "2026-10-08",
    displayDate: "October 8, 2026",
    phase: "regular",
    byeTeam: 9,

    games: [
      {
        draw: "early",
        sheet: 1,
        teamA: 11,
        teamB: 1,
        winner: 11,
        resultType: "win"
      },

      {
        draw: "early",
        sheet: 2,
        teamA: 7,
        teamB: 3,
        winner: 3,
        resultType: "win"
      },

      {
        draw: "early",
        sheet: 3,
        teamA: 8,
        teamB: 10,
        winner: 10,
        resultType: "win"
      },

      {
        draw: "late",
        sheet: 1,
        teamA: 4,
        teamB: 6,
        winner: 6,
        resultType: "win"
      },

      {
        draw: "late",
        sheet: 2,
        teamA: 2,
        teamB: 5,
        winner: 5,
        resultType: "win"
      }
    ],

    teamNortham: {
      opponent: 3,
      result: "L",
      teamScore: 0,
      opponentScore: 7,
      ends: 6,
      draw: "early",
      time: "7:00 PM",
      sheet: 2,
      rockColor: "Yellow",
      lineup: [
        "Richard",
        "Jason",
        "Tom",
        "Mike"
      ],
      notes: "We all struggled to make shots."
    }
  },

  {
  week: 3,
  date: "2026-10-15",
  displayDate: "October 15, 2026",
  phase: "regular",
  byeTeam: 11,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 3,
      teamB: 6,
      winner: null,
      resultType: "tie"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 4,
      teamB: 2,
      winner: 4,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 9,
      teamB: 1,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 8,
      teamB: 5,
      winner: 8,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 10,
      teamB: 7,
      winner: 7,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 10,
    result: "W",
    teamScore: 8,
    opponentScore: 4,
    ends: 7,
    draw: "late",
    time: "9:15 PM",
    sheet: 2,
    rockColor: "Yellow",
    lineup: [
      "Jason",
      "Tom",
      "Mike"
    ],
    notes: "The three of us played well."
  }
},
  
{
  week: 4,
  date: "2026-10-22",
  displayDate: "October 22, 2026",
  phase: "regular",
  byeTeam: 4,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 11,
      teamB: 3,
      winner: 3,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 10,
      teamB: 5,
      winner: 10,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 1,
      teamB: 6,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 7,
      teamB: 8,
      winner: 7,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 2,
      teamB: 9,
      winner: 2,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 8,
    result: "W",
    teamScore: 8,
    opponentScore: 6,
    ends: 8,
    draw: "late",
    time: "9:15 PM",
    sheet: 1,
    rockColor: "Red",
    lineup: [
      "Dallas",
      "Jeff",
      "Tom",
      "Mike"
    ],
    notes: "Fairly even game, went back and forth."
  }
},  

{
  week: 5,
  date: "2026-10-29",
  displayDate: "October 29, 2026",
  phase: "regular",
  byeTeam: 9,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 8,
      teamB: 4,
      winner: 4,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 3,
      teamB: 2,
      winner: 3,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 11,
      teamB: 5,
      winner: 5,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 6,
      teamB: 10,
      winner: 6,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 1,
      teamB: 7,
      winner: 1,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 1,
    result: "L",
    teamScore: 2,
    opponentScore: 8,
    ends: 6,
    draw: "late",
    time: "9:15 PM",
    sheet: 2,
    rockColor: "Yellow",
    lineup: [
      "Jason",
      "Jeff",
      "Tom",
      "Mike"
    ],
    notes: "Gave up 4 in the first, otherwise close game."
  }
},

  {
  week: 6,
  date: "2026-11-05",
  displayDate: "November 5, 2026",
  phase: "regular",
  byeTeam: 3,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 7,
      teamB: 9,
      winner: 9,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 1,
      teamB: 4,
      winner: 4,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 10,
      teamB: 6,
      winner: 6,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 8,
      teamB: 11,
      winner: 11,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 2,
      teamB: 5,
      winner: 5,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 9,
    result: "L",
    teamScore: 3,
    opponentScore: 6,
    ends: 7,
    draw: "early",
    time: "7:00 PM",
    sheet: 1,
    rockColor: "Red",
    lineup: [
      "Dallas",
      "Jason",
      "Tom",
      "Mike"
    ],
    notes: "Other team played well, made it tough for us."
  }
},

  {
  week: 7,
  date: "2026-11-12",
  displayDate: "November 12, 2026",
  phase: "regular",
  byeTeam: 11,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 6,
      teamB: 9,
      winner: null,
      resultType: "tie"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 5,
      teamB: 3,
      winner: 3,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 8,
      teamB: 1,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 2,
      teamB: 7,
      winner: 2,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 10,
      teamB: 4,
      winner: 4,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 2,
    result: "L",
    teamScore: 6,
    opponentScore: 7,
    ends: 7,
    draw: "late",
    time: "9:15 PM",
    sheet: 1,
    rockColor: "Red",
    lineup: [
      "Jason",
      "Jeff",
      "Tom",
      "Mike"
    ],
    notes: "Slow start, but we played better as the game went on."
  }
},

{
  week: 8,
  date: "2026-11-19",
  displayDate: "November 19, 2026",
  phase: "regular",
  byeTeam: 8,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 1,
      teamB: 5,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 10,
      teamB: 7,
      winner: 7,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 4,
      teamB: 11,
      winner: 4,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 6,
      teamB: 2,
      winner: 6,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 3,
      teamB: 9,
      winner: 3,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 10,
    result: "W",
    teamScore: 6,
    opponentScore: 4,
    ends: 7,
    draw: "early",
    time: "7:00 PM",
    sheet: 2,
    rockColor: "Red",
    lineup: [
      "Cory",
      "Jason",
      "Jeff",
      "Mike"
    ],
    notes: "Close game, came down to last shot."
  }
},


{
  week: 9,
  date: "2026-11-26",
  displayDate: "November 26, 2026",
  phase: "regular",
  byeTeam: 10,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 11,
      teamB: 2,
      winner: 2,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 4,
      teamB: 9,
      winner: 4,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 5,
      teamB: 7,
      winner: 7,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 1,
      teamB: 3,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 6,
      teamB: 8,
      winner: 6,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 5,
    result: "W",
    teamScore: 10,
    opponentScore: 7,
    ends: 8,
    draw: "early",
    time: "7:00 PM",
    sheet: 3,
    rockColor: "Red",
    lineup: [
      "Cory",
      "Jason",
      "Jeff",
      "Tom"
    ],
    notes: "Good close game."
  }
},

{
  week: 10,
  date: "2026-12-03",
  displayDate: "December 3, 2026",
  phase: "regular",
  byeTeam: 5,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 4,
      teamB: 7,
      winner: 7,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 2,
      teamB: 11,
      winner: 2,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 8,
      teamB: 3,
      winner: 8,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 6,
      teamB: 9,
      winner: 6,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 1,
      teamB: 10,
      winner: 1,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 4,
    result: "W",
    teamScore: 8,
    opponentScore: 5,
    ends: 7,
    draw: "early",
    time: "7:00 PM",
    sheet: 1,
    rockColor: "Yellow",
    lineup: [
      "Jeff",
      "Tom",
      "Mike"
    ],
    notes: "Close game other than us getting 4 in the 6th end."
  }
},

{
  week: 11,
  date: "2026-12-10",
  displayDate: "December 10, 2026",
  phase: "regular",
  byeTeam: 7,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 9,
      teamB: 8,
      winner: 9,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 5,
      teamB: 6,
      winner: 6,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 1,
      teamB: 2,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 11,
      teamB: 10,
      winner: 10,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 3,
      teamB: 4,
      winner: 3,
      resultType: "win"
        }
  ]
},
  
{
  week: 12,
  date: "2026-12-17",
  displayDate: "December 17, 2026",
  phase: "regular",
  byeTeam: 4,

  games: [
    {
      draw: "early",
      sheet: 1,
      teamA: 1,
      teamB: 5,
      winner: 1,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 2,
      teamA: 3,
      teamB: 7,
      winner: 7,
      resultType: "win"
    },

    {
      draw: "early",
      sheet: 3,
      teamA: 8,
      teamB: 10,
      winner: 10,
      resultType: "win"
    },

    {
      draw: "late",
      sheet: 1,
      teamA: 2,
      teamB: 6,
      winner: null,
      resultType: "tie"
    },

    {
      draw: "late",
      sheet: 2,
      teamA: 9,
      teamB: 11,
      winner: 9,
      resultType: "win"
    }
  ],

  teamNortham: {
    opponent: 3,
    result: "W",
    teamScore: 8,
    opponentScore: 4,
    ends: 6,
    draw: "early",
    time: "7:00 PM",
    sheet: 2,
    rockColor: "Yellow",
    lineup: [
      "Jason",
      "Jeff",
      "Tom",
      "Mike"
    ],
    notes: "Good game, Mike missed first end."
  }
}
];
