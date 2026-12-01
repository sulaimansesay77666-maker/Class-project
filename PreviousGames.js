const apiURL =
    "https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=";

// Get HTML elements
const leagueSelect = document.querySelector("#leagueSelect");
const pastGamesList = document.querySelector("#pastGamesList");
const gameCount = document.querySelector("#gameCount");
const leagueName = document.querySelector("#leagueName");

async function loadPastGames() {

    try {
        const leagueID = leagueSelect.value;

        const selectedLeague =
            leagueSelect.options[leagueSelect.selectedIndex].text;

        leagueName.textContent = selectedLeague;
        gameCount.textContent = "Loading games...";

        pastGamesList.innerHTML = "<p>Loading past games...</p>";

        const response = await fetch(apiURL + leagueID);

        if (!response.ok) {
            throw new Error("Could not connect to API");
        }

        const data = await response.json();

        if (!data.events || data.events.length === 0) {
            pastGamesList.innerHTML =
                "<p>No past games are available.</p>";

            gameCount.textContent = "0 Games";
            return;
        }

        pastGamesList.innerHTML = "";

        gameCount.textContent = data.events.length + " Games";

        data.events.forEach(function(game) {

            const gameCard = document.createElement("div");
            gameCard.className = "past-game-card";

            const date = document.createElement("p");
            date.className = "game-date";
            date.textContent = game.dateEvent || "Date unavailable";

            const teams = document.createElement("div");
            teams.className = "game-teams";

            const homeTeam = document.createElement("h3");
            homeTeam.textContent = game.strHomeTeam || "Home Team";

            const score = document.createElement("h2");
            score.className = "game-score";

            if (game.intHomeScore !== null && game.intAwayScore !== null) {
                score.textContent =
                    game.intHomeScore + " - " + game.intAwayScore;
            } else {
                score.textContent = "No Score";
            }

            const awayTeam = document.createElement("h3");
            awayTeam.textContent = game.strAwayTeam || "Away Team";

            teams.appendChild(homeTeam);
            teams.appendChild(score);
            teams.appendChild(awayTeam);

            const status = document.createElement("p");
            status.className = "game-status";
            status.textContent = "Full Time";

            gameCard.appendChild(date);
            gameCard.appendChild(teams);
            gameCard.appendChild(status);

            pastGamesList.appendChild(gameCard);

        });

    } catch (error) {

        console.error("Past Games Error:", error);

        gameCount.textContent = "Error";

        pastGamesList.innerHTML =
            "<p>Unable to load past games. Please try again later.</p>";
    }
}

leagueSelect.addEventListener("change", function() {
    loadPastGames();
});
loadPastGames();
