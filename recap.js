const recapApiURL = "https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=4328";

const matchTitle = document.querySelector(".page-intro h2");
const matchInfo = document.querySelector(".intro-text");
const competition = document.querySelector(".competition");
const homeTeam = document.querySelector(".scoreboard .team:first-child strong");
const awayTeam = document.querySelector(".scoreboard .team:last-child strong");
const score = document.querySelector(".score");
const matchMeta = document.querySelector(".match-meta");
const leadSummary = document.querySelector(".lead-summary");
const timelineList = document.querySelector(".timeline-list");
const statsList = document.querySelector("#statsList");
const notesBody = document.querySelector("#notesBody");

async function loadRecap() {
    try {
        const response = await fetch(recapApiURL);

        if (!response.ok) {
            throw new Error("Could not connect to the API");
        }

        const data = await response.json();

        if (!data.events || data.events.length === 0) {
            throw new Error("No match results found");
        }

        const matches = data.events
            .filter(function (match) {
                return (
                    match.intHomeScore !== null &&
                    match.intAwayScore !== null &&
                    match.intHomeScore !== "" &&
                    match.intAwayScore !== ""
                );
            })
            .sort(function (a, b) {
                return new Date(b.dateEvent) - new Date(a.dateEvent);
            });

        if (matches.length === 0) {
            throw new Error("No completed matches found");
        }

        const match = matches[0];

        matchTitle.textContent = match.strHomeTeam + " vs. " + match.strAwayTeam;

        matchInfo.textContent =
            (match.strLeague || "Football") +
            " • " +
            (match.dateEvent || "Date unavailable") +
            " • " +
            (match.strVenue || "Venue unavailable");

        competition.textContent = match.strLeague || "Football";

        homeTeam.textContent = match.strHomeTeam;
        awayTeam.textContent = match.strAwayTeam;

        const homeScore = Number(match.intHomeScore);
        const awayScore = Number(match.intAwayScore);

        score.textContent = homeScore + " - " + awayScore;
        matchMeta.textContent = "Full Time";

        const teamTags = document.querySelectorAll(".outcome-tag");

        if (homeScore > awayScore) {
            teamTags[0].textContent = "W";
            teamTags[1].textContent = "L";
        } else if (awayScore > homeScore) {
            teamTags[0].textContent = "L";
            teamTags[1].textContent = "W";
        } else {
            teamTags[0].textContent = "D";
            teamTags[1].textContent = "D";
        }

        let summary = "";

        if (homeScore > awayScore) {
            summary =
                match.strHomeTeam +
                " defeated " +
                match.strAwayTeam +
                " " +
                homeScore +
                " - " +
                awayScore +
                ".";
        } else if (awayScore > homeScore) {
            summary =
                match.strAwayTeam +
                " defeated " +
                match.strHomeTeam +
                " " +
                awayScore +
                " - " +
                homeScore +
                ".";
        } else {
            summary =
                match.strHomeTeam +
                " and " +
                match.strAwayTeam +
                " finished in a draw.";
        }

        leadSummary.textContent = summary;

        await Promise.all([loadTimeline(match.idEvent), loadStats(match.idEvent)]);

        notesBody.innerHTML =
            "<p>Final result: " +
            summary +
            " Check the match timeline and statistics for more details.</p>";
    } catch (error) {
        console.error("API Error:", error);

        matchTitle.textContent = "Unable to load match";
        leadSummary.textContent =
            "Match information could not be loaded. Please try again later.";

        timelineList.innerHTML = "<li>Match timeline is unavailable.</li>";
        statsList.innerHTML = "<p>Match statistics are unavailable.</p>";
        notesBody.innerHTML = "<p>Match notes are unavailable right now.</p>";
    }
}

async function loadTimeline(eventID) {
    try {
        const url =
            "https://www.thesportsdb.com/api/v1/json/123/lookuptimeline.php?id=" +
            eventID;

        const response = await fetch(url);
        const data = await response.json();

        timelineList.innerHTML = "";

        if (!data.timeline || data.timeline.length === 0) {
            timelineList.innerHTML =
                "<li>Timeline information is not available for this match.</li>";
            return;
        }

        data.timeline.forEach(function (event) {
            const item = document.createElement("li");

            const minute = document.createElement("span");
            minute.className = "minute";
            minute.textContent = event.strTime || "";

            const description = document.createElement("span");
            description.textContent =
                (event.strTimeline || "Match event") +
                (event.strPlayer ? " - " + event.strPlayer : "") +
                (event.strTeam ? " (" + event.strTeam + ")" : "");

            item.appendChild(minute);
            item.appendChild(description);
            timelineList.appendChild(item);
        });
    } catch (error) {
        console.error("Timeline Error:", error);
        timelineList.innerHTML = "<li>Could not load match timeline.</li>";
    }
}

async function loadStats(eventID) {
    try {
        const url =
            "https://www.thesportsdb.com/api/v1/json/123/lookupeventstats.php?id=" +
            eventID;

        const response = await fetch(url);
        const data = await response.json();

        statsList.innerHTML = "";

        if (!data.eventstats || data.eventstats.length === 0) {
            statsList.innerHTML =
                "<p>Statistics are not available for this match.</p>";
            return;
        }

        data.eventstats.forEach(function (stat) {
            const row = document.createElement("div");
            row.className = "stat-row";

            const homeValue = document.createElement("span");
            homeValue.textContent = stat.intHome || "0";

            const label = document.createElement("span");
            label.className = "stat-label";
            label.textContent = stat.strStat || "Statistic";

            const awayValue = document.createElement("span");
            awayValue.textContent = stat.intAway || "0";

            row.appendChild(homeValue);
            row.appendChild(label);
            row.appendChild(awayValue);

            statsList.appendChild(row);
        });
    } catch (error) {
        console.error("Statistics Error:", error);
        statsList.innerHTML = "<p>Could not load match statistics.</p>";
    }
}

loadRecap();

