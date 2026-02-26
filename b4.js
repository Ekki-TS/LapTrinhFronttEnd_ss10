const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];

function analyzeSalary(minYears, teamPlayers) {

    let filteredPlayers = teamPlayers.filter(function(player) {
        return player.years >= minYears;
    });

    if (filteredPlayers.length === 0) {
        return {
            totalSalary: 0,
            highestPaid: null,
            lowestPaid: null
        };
    }

    let totalSalary = 0;
    let highestPaid = filteredPlayers[0];
    let lowestPaid = filteredPlayers[0];

    for (let i = 0; i < filteredPlayers.length; i++) {
        totalSalary += filteredPlayers[i].salary;

        if (filteredPlayers[i].salary > highestPaid.salary) {
            highestPaid = filteredPlayers[i];
        }

        if (filteredPlayers[i].salary < lowestPaid.salary) {
            lowestPaid = filteredPlayers[i];
        }
    }

    return {
        totalSalary: totalSalary,
        highestPaid: highestPaid,
        lowestPaid: lowestPaid
    };
}