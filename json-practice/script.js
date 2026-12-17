//Task 1
let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function() {
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name: " + profile.name + " " + "Grade: " + profile.grade);
    console.log("Is Senior: " + profile.isSenior);
    console.log("2nd Favorite Food: " + profile.favoriteFoods[1]);
    console.log("How many favorite foods: " + profile.favoriteFoods.length);
};
profileRequest.send();

//Task 2
let playlistRequest = new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload = function() {
    let playlist = JSON.parse(playlistRequest.responseText);
    console.log("How many songs: " + playlist.length);
    console.log("First song Title: " + playlist[0].title);
    console.log("Third song Artist: " + playlist[2].artist);
    console.log("Last Title: " + `${playlist[playlist.length - 1].title}`);
    console.log("Length of first two songs (minutes): " + (playlist[0].minutes + playlist[1].minutes));
};
playlistRequest.send();

//Task 3
let teamRequest = new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload = function() {
    let team = JSON.parse(teamRequest.responseText);
    console.log("Team name: " + team.teamName);
    console.log("Coach name: " + team.coach.name);
    console.log("Years Coaching: " + team.coach.yearsCoaching);
    console.log("Number of Players: " + team.players.length);
    console.log("First Player Name: " + team.players[0].name);
    console.log("Last Player Number: " + team.players[3].number);
    console.log("Third Player's Position: " + team.players[2].position);

};
teamRequest.send();

//Task 4
let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
// menuRequest.open("GET", "menus.json"); // 404 Not Found
menuRequest.onload = function() {
    let menu = JSON.parse(menuRequest.responseText);
    console.log("Status: " + menuRequest.status);
    console.log("Date: " + menu.date + " " + "How many items: " + menu.items.length);
    console.log("2nd item name: " + menu.items[1].item)
    console.log("Price of Pizza & Salad: " + (menu.items[0].price + menu.items[2].price));

};
menuRequest.send();

//Task 5
let newSong = {"title": "New Song", "artist": "New Artist", "minutes": 3.5, "explicit": false};
console.log(JSON.stringify(newSong));


/*EXIT TICKETTTT
1. JSON.parse()
2. team.players[2].position
3. 404 means file was not found (error)
*/
