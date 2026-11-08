let bunnyX = 45;
let bunnyY = 75;

//Bunny
function moveBunny(direction) {

    if (direction == "left") {
        bunnyX = bunnyX - 3;
    }
    else if (direction == "right") {
        bunnyX = bunnyX + 3;
    }
    else if (direction == "up") {
        bunnyY = bunnyY - 3;
    }
    else if (direction == "down") {
        bunnyY = bunnyY + 3;
    }

    
    if (bunnyX < 5) {
        bunnyX = 5;
    }
    if (bunnyX > 95) {
        bunnyX = 95;
    }
    if (bunnyY < 15) {
        bunnyY = 15;
    }
    if (bunnyY > 85) {
        bunnyY = 85;
    }

    $("#pink-bunny").css("left", bunnyX + "%");
    $("#pink-bunny").css("top", bunnyY + "%");
}


$(document).keydown(function(event) {

    if (event.key == "ArrowLeft") {
        event.preventDefault();
        moveBunny("left");
    }
    else if (event.key == "ArrowRight") {
        event.preventDefault();
        moveBunny("right");
    }
    else if (event.key == "ArrowUp") {
        event.preventDefault();
        moveBunny("up");
    }
    else if (event.key == "ArrowDown") {
        event.preventDefault();
        moveBunny("down");
    }

});


function talkBunny(mood) {

    if (mood == "happy") {
        $("#output").html("Hi! Welcome to Candyland!");
    }
    else {
        $("#output").html("I'm sleepy...");
    }
}


function visitHouse(place) {

    if (place == "house" &&
        bunnyX > 35 && bunnyX < 55 &&
        bunnyY > 45 && bunnyY < 80) {

        $("#output").html("Welcome to my candy house!");
    }
    else {
        $("#output").html("Walk closer to the house!");
    }
}


function feedBunny(food) {

    if (food == "cake") {
        $("#output").html("Yummy! I love cake!");
    }
    else {
        $("#output").html("Maybe later!");
    }
}


$("#talk-button").click(function() {
    talkBunny("happy");
});

$("#house-button").click(function() {
    visitHouse("house");
});

$("#feed-button").click(function() {
    feedBunny("cake");
});

$("#pink-bunny").click(function() {
    talkBunny("happy");
});

$("#pink-bunny").hover(
    function() {
        $(this).addClass("bunny-hover");
        $("#output").text("Hello!");
    },
    function() {
        $(this).removeClass("bunny-hover");
    }
);