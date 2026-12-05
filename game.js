let player = { Name: "", coins: 100, winds: 0, inventory : [],
    body: { head: "normal", arms: "nomral", legs: "normal"}
    /*describe player*/
};
/*saveing*/
function savePlayer() {
    localStorage.setItem("player", JSON.stringify(player));
/*json turn object to text*/
}

/*loading*/
function loadPlayer() {
    const saved = localStorage.getItem("player");
    /*json shipping box turn text to objects*/
    if (saved) player = JSON.parse(saved);
}

/*show*/
function showPlayer() {
    if (!document.getElementById("coins")) return;
    /*return = stop fucntion if this page has no coins tag, do nothing*/
   document.getElementById("coins").textContent = player.coins;
}

loadPlayer();
showPlayer();

/*go insde*/
