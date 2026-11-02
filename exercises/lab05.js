
function askNumber(whatNumber) {

    let userNumber = prompt("Guess a number from 1 to 10!");

    if (userNumber === null) {
        $("#output").html("Maybe next time!");
    }
    else if (userNumber.trim() === "") {
        $("#output").html("Please enter a number!");
    }
    else if (Number(userNumber) < 1 || Number(userNumber) > 10 || isNaN(Number(userNumber))) {
        $("#output").html("Please choose a number from 1 to 10!");
    }
    else if (Number(userNumber) == whatNumber) {
        $("#output").html("You got it! wowooooohhoooowoowoo🎉");
    }
    else if (Number(userNumber) < whatNumber) {
        $("#output").html("Too low! Try a bigger number!");
    }
    else {
        $("#output").html("Too high! Try a smaller number!");
    }
}

$("#good-button").click(function () {
    askNumber(5);
});
