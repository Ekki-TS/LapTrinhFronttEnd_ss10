const players = [
  { name: "Messi", position: "Forward", age: 36, goals: 25, assists: 15, matches: 34, yellowCards: 2 },
  { name: "Ronaldo", position: "Forward", age: 39, goals: 30, assists: 10, matches: 38, yellowCards: 4 },
  { name: "Neymar", position: "Forward", age: 32, goals: 18, assists: 20, matches: 32, yellowCards: 3 },
  { name: "De Bruyne", position: "Midfielder", age: 33, goals: 8, assists: 25, matches: 35, yellowCards: 1 },
  { name: "Kante", position: "Midfielder", age: 33, goals: 2, assists: 5, matches: 36, yellowCards: 0 },
  { name: "Van Dijk", position: "Defender", age: 33, goals: 5, assists: 3, matches: 33, yellowCards: 2 },
  { name: "Alisson", position: "Goalkeeper", age: 31, goals: 0, assists: 1, matches: 37, yellowCards: 0 }
];

function generateRankingReport(minMatches, players) {

  let ranked = players
    .map((player, index) => ({ ...player, originalIndex: index }))
    .filter(player => player.matches >= minMatches)
    .map(player => {
      let performanceScore = Math.round(((player.goals + player.assists) / player.matches) * 100) / 100;
      let efficiencyScore = Math.round((performanceScore - (player.yellowCards / player.matches) * 10) * 100) / 100;

      return {
        ...player,
        performanceScore,
        efficiencyScore
      };
    })
    .sort((a, b) => {
      if (b.efficiencyScore !== a.efficiencyScore) {
        return b.efficiencyScore - a.efficiencyScore;
      }
      if (b.performanceScore !== a.performanceScore) {
        return b.performanceScore - a.performanceScore;
      }
      if (b.goals !== a.goals) {
        return b.goals - a.goals;
      }
      return a.originalIndex - b.originalIndex;
    });

  console.log("XẾP HẠNG ĐỘI BÓNG (từ", minMatches, "trận trở lên)\n");

  ranked.forEach((player, index) => {
    console.log(
      `${index + 1}. ${player.name} - Efficiency: ${player.efficiencyScore} | Performance: ${player.performanceScore} | Goals: ${player.goals}`
    );
  });

  console.log("\nTổng số cầu thủ xếp hạng:", ranked.length);

  if (ranked.length > 0) {
    console.log("Cầu thủ xuất sắc nhất:", ranked[0].name);

    let top3 = ranked.slice(0, 3);
    let avgEfficiency =
      Math.round(
        (top3.reduce((sum, p) => sum + p.efficiencyScore, 0) / top3.length) * 100
      ) / 100;

    console.log("Trung bình efficiency top 3:", avgEfficiency);
  }
}

generateRankingReport(30, players);