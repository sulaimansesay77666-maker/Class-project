const apiURL =
    "https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=";

const leagueSelect = document.querySelector("#leagueSelect");
const leagueTableBody = document.querySelector("#leagueTableBody");
const teamCount = document.querySelector("#teamCount");
const leagueName = document.querySelector("#leagueName");

// Load league table
async function loadLeagueTable() {

    try {

        const leagueID = leagueSelect.value;

        const selectedLeague =
            leagueSelect.options[leagueSelect.selectedIndex].text;

        leagueName.textContent = selectedLeague;

        teamCount.textContent = "Loading table...";

        leagueTableBody.innerHTML =
            "<tr><td colspan='8'>Loading standings...</td></tr>";

        const response = await fetch(apiURL + leagueID);

        if (!response.ok) {
            throw new Error("Could not connect to API");
        }

        const data = await response.json();

        if (!data.table || data.table.length === 0) {
    leagueTableBody.innerHTML =
        "<tr><td colspan='8'>Standings are not available.</td></tr>";
    teamCount.textContent = "No teams found";
    return;
}

leagueTableBody.innerHTML = "";

teamCount.textContent = data.table.length + " Teams";

data.table.forEach(function(team) {
});
        }

        leagueTableBody.innerHTML = "";

        teamCount.textContent =
            data.table.length + " Teams";

        data.table.forEach(function(team) {

            const row = document.createElement("tr");

            const position = document.createElement("td");
            position.textContent = team.intRank ?? "-";

            const club = document.createElement("td");
            club.className = "club-name";
            club.textContent = team.strTeam || "Unknown Team";

            const played = document.createElement("td");
            played.textContent = team.intPlayed ?? "-";

            const wins = document.createElement("td");
            wins.textContent = team.intWin ?? "-";

            const draws = document.createElement("td");
            draws.textContent = team.intDraw ?? "-";

            const losses = document.createElement("td");
            losses.textContent = team.intLoss ?? "-";

            const goalDifference = document.createElement("td");
            goalDifference.textContent =
                team.intGoalDifference ?? "-";

            const points = document.createElement("td");
            points.className = "points";
            points.textContent = team.intPoints ?? "-";

            row.appendChild(position);
            row.appendChild(club);
            row.appendChild(played);
            row.appendChild(wins);
            row.appendChild(draws);
            row.appendChild(losses);
            row.appendChild(goalDifference);
            row.appendChild(points);

            leagueTableBody.appendChild(row);

        });

    } catch (error) {

        console.error("League Table Error:", error);

        teamCount.textContent = "Error";

        leagueTableBody.innerHTML =
            "<tr><td colspan='8'>Unable to load league table. Please try again later.</td></tr>";

    }

}

leagueSelect.addEventListener("change", function() {
    loadLeagueTable();
});

loadLeagueTable();
