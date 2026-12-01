const apiURLs = [
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4328",
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4331",
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4332",
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4334",
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4335",
    "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4480"
];

const form = document.querySelector("#matchSearchForm");
const team = document.querySelector("#teamSearch");
const result = document.querySelector("#searchResult");
const fixturesList = document.querySelector("#fixturesList");
const fixtureCount = document.querySelector("#fixtureCount");

function getMatchDate(match) {

    let dateString = match.strTimestamp;

    if (!dateString) {
        dateString = match.dateEvent + "T" + (match.strTime || "00:00:00");
    }

    if (!dateString.endsWith("Z")) {
        dateString = dateString + "Z";
    }

    return new Date(dateString);
}

async function getUpcomingGames() {

    try {

        fixturesList.textContent = "Loading upcoming games...";

        const responses = await Promise.all(
            apiURLs.map(url => fetch(url))
        );

        const dataList = await Promise.all(
            responses.map(response => {
                if (!response.ok) {
                    throw new Error("Could not load the API.");
                }

                return response.json();
            })
        );

        const allMatches = dataList.flatMap(data => data.events || []);

        allMatches.sort(function(a, b) {
            return getMatchDate(a) - getMatchDate(b);
        });

        fixturesList.innerHTML = "";

        if (allMatches.length === 0) {
            fixturesList.textContent = "No upcoming games found.";
            fixtureCount.textContent = "0 Fixtures";
            return;
        }

        allMatches.forEach(function(match) {

            const matchDate = getMatchDate(match);

            const date = matchDate.toLocaleDateString();

            const time = matchDate.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit"
            });

            const card = document.createElement("article");
            card.className = "fixture-card";

            const competition = document.createElement("div");
            competition.className = "competition";
            competition.textContent = match.strLeague || "Soccer";

            // Match information
            const matchInfo = document.createElement("div");
            matchInfo.className = "match-info";

            const homeTeam = document.createElement("div");
            homeTeam.className = "team";

            const homeBadge = document.createElement("div");
            homeBadge.className = "team-badge";
            homeBadge.textContent = "HOME";

            const homeName = document.createElement("span");
            homeName.textContent = match.strHomeTeam || "Home Team";

            homeTeam.appendChild(homeBadge);
            homeTeam.appendChild(homeName);

            const matchTime = document.createElement("div");
            matchTime.className = "match-time";

            const vs = document.createElement("span");
            vs.className = "vs";
            vs.textContent = "VS";

            const kickoff = document.createElement("strong");
            kickoff.textContent = time;

            const matchDateText = document.createElement("span");
            matchDateText.className = "match-date";
            matchDateText.textContent = "Date: " + date;

            matchTime.appendChild(vs);
            matchTime.appendChild(kickoff);
            matchTime.appendChild(matchDateText);

            const awayTeam = document.createElement("div");
            awayTeam.className = "team";

            const awayBadge = document.createElement("div");
            awayBadge.className = "team-badge";
            awayBadge.textContent = "AWAY";

            const awayName = document.createElement("span");
            awayName.textContent = match.strAwayTeam || "Away Team";

            awayTeam.appendChild(awayBadge);
            awayTeam.appendChild(awayName);

            matchInfo.appendChild(homeTeam);
            matchInfo.appendChild(matchTime);
            matchInfo.appendChild(awayTeam);

            const footer = document.createElement("div");
            footer.className = "fixture-footer";

            const kickoffText = document.createElement("span");
            kickoffText.textContent = "Kickoff: " + time;

            const status = document.createElement("span");
            status.className = "status";
            status.textContent = "UPCOMING";

            footer.appendChild(kickoffText);
            footer.appendChild(status);

            // Add everything to the card
            card.appendChild(competition);
            card.appendChild(matchInfo);
            card.appendChild(footer);

            fixturesList.appendChild(card);

        });

        fixtureCount.textContent = allMatches.length + " Fixtures";

    } catch (error) {

        fixturesList.textContent = "Unable to load games. Please try again.";
        fixtureCount.textContent = "Error";

        console.log("API Error:", error);

    }
}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const teamName = team.value.toLowerCase().trim();

    const matches = document.querySelectorAll(".fixture-card");

    let found = false;

    if (teamName === "") {
        result.textContent = "Please enter a team name.";
        return;
    }

    matches.forEach(function(match) {

        if (match.textContent.toLowerCase().includes(teamName)) {
            found = true;
        }

    });

    if (found) {
        result.textContent = "Upcoming match found!";
    } else {
        result.textContent = "No upcoming matches found.";
    }

});

getUpcomingGames();

