const apiURL = "https://www.thesportsdb.com/api/v1/json/123/eventslive.php";

const resultsList = document.querySelector("#resultsList");
const resultsCount = document.querySelector("#resultsCount");

async function loadLiveScores() {
    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Could not connect to the API");
        }

        const data = await response.json();

        const soccerMatches = (data.events || []).filter(
            match => match.strSport === "Soccer"
        );

        resultsList.innerHTML = "";

        if (soccerMatches.length === 0) {
            resultsCount.textContent = "0 Live Matches";
            resultsList.innerHTML =
                '<p class="empty-state">There are currently no live soccer matches.</p>';
            return;
        }

        const label = soccerMatches.length === 1 ? "Live Match" : "Live Matches";
        resultsCount.textContent = `${soccerMatches.length} ${label}`;

        soccerMatches.forEach(function (match) {
            const matchCard = document.createElement("article");
            matchCard.className = "result-card";

            const league = document.createElement("p");
            league.className = "competition";
            league.textContent = match.strLeague || "Soccer";

            const teams = document.createElement("div");
            teams.className = "result-teams";

            const homeTeam = document.createElement("span");
            homeTeam.textContent = match.strHomeTeam || "Home";

            const score = document.createElement("strong");
            const homeScore = match.intHomeScore ?? "0";
            const awayScore = match.intAwayScore ?? "0";
            score.textContent = `${homeScore} - ${awayScore}`;

            const awayTeam = document.createElement("span");
            awayTeam.textContent = match.strAwayTeam || "Away";

            const status = document.createElement("p");
            status.className = "match-status";
            status.textContent = match.strProgress ? `${match.strProgress}'` : "LIVE";

        
            teams.appendChild(homeTeam);
            teams.appendChild(score);
            teams.appendChild(awayTeam);

            matchCard.appendChild(league);
            matchCard.appendChild(teams);
            matchCard.appendChild(status);

            resultsList.appendChild(matchCard);
        });

    } catch (error) {
        console.error("Live Scores Error:", error);
        resultsCount.textContent = "Error";
        resultsList.innerHTML =
            '<p class="empty-state">NO live matches available. Please try again later.</p>';
    }
}

loadLiveScores();

setInterval(loadLiveScores, 60000);