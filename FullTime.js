const latestMatch = document.querySelector("#latestMatch");
const matchDescription = document.querySelector("#matchDescription");

const homeApiURL = "https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=4328";

async function getLatestMatch() {
    try {
        const response = await fetch(homeApiURL);

        if (!response.ok) {
            throw new Error("Could not connect to API");
        }

        const data = await response.json();

        if (!data.events || data.events.length === 0) {
            latestMatch.textContent = "No recent matches found.";
            matchDescription.textContent = "Check back later for updates.";
            return;
        }

        const match = data.events[0];

        latestMatch.innerHTML = `
            <p>${match.strHomeTeam}</p>
            <h2>${match.intHomeScore} - ${match.intAwayScore}</h2>
            <p>${match.strAwayTeam}</p>
        `;

        matchDescription.textContent =
            match.strHomeTeam +
            " played " +
            match.strAwayTeam +
            " in the " +
            match.strLeague +
            ".";
    } catch (error) {
        latestMatch.textContent = "Unable to load match.";
        matchDescription.textContent = "Please try again later.";
        console.error("API Error:", error);
    }
}

getLatestMatch();
