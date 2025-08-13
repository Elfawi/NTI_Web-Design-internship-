const game = {
    team1: 'Bayern Munich',
    team2: 'Borrussia Dortmund',
    players: [
      [
        'Neuer',
        'Pavard',
        'Martinez',
        'Alaba',
        'Davies',
        'Kimmich',
        'Goretzka',
        'Coman',
        'Muller',
        'Gnarby',
        'Lewandowski',
      ],
      [
        'Burki',
        'Schulz',
        'Hummels',
        'Akanji',
        'Hakimi',
        'Weigl',
        'Witsel',
        'Hazard',
        'Brandt',
        'Sancho',
        'Gotze',
      ],
    ],
    score: '4:0',
    scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
    date: 'Nov 9th, 2037',
    odds: {
      team1: 1.33,
      x: 3.25,
      team2: 6.5,
    },
  };
  const [players1, players2] = game.players;
  
  const [gk, ...fieldPlayers] = players1;
  
  const allPlayers = [...players1, ...players2];
  
  const players1Final = [...players1, 'Thiago', 'Coutinho', 'Perisic'];
  
  const { team1, x: draw, team2 } = game.odds;
  
  const printGoals = function (...players) {
    console.log(`${players.length} goals were scored by:`);
    for (const player of players) {
      console.log(player);
    }
  };
  
  printGoals('Davies', 'Muller', 'Lewandowski', 'Kimmich');
  printGoals(...game.scored);
  
  const likelyWinner = game.odds.team1 < game.odds.team2 && game.team1 || game.team2;
  console.log(`${likelyWinner} is more likely to win`);
  
  for (const [i, player] of game.scored.entries()) {
    console.log(`Goal ${i + 1}: ${player}`);
  }

  const odds = Object.values(game.odds);
  let averageOdd = 0;
  for (const odd of odds) {
    averageOdd += odd;
  }
  averageOdd /= odds.length;
  console.log(`Average odd: ${averageOdd}`);
  
  console.log(`Odd of victory ${game.team1}: ${game.odds.team1}`);
  console.log(`Odd of draw: ${game.odds.x}`);
  console.log(`Odd of victory ${game.team2}: ${game.odds.team2}`);
  
  const scorers = {};
  for (const player of game.scored) {
    scorers[player] = (scorers[player] || 0) + 1;
  }
  console.log("Scorers",scorers);
  