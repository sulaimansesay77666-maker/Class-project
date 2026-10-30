
const form = document.querySelector("#matchSearchForm");
const team = document.querySelector("#teamSearch");
const result = document.querySelector("#searchResult");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let teamName = team.value.toLowerCase();
    let matches = document.querySelectorAll(".fixture-card");
    let found = false;

    matches.forEach(function(match) {
        if (match.textContent.toLowerCase().includes(teamName)) {
            found = true;
        }
    });

    if (teamName === "") {
        result.textContent = "Please enter a team name.";
    }
    else if (found) {
        result.textContent = "Upcoming match found!";
    }
    else {
        result.textContent = "No upcoming matches found.";
    }
});
