let homeScore = 0
let guestScore = 0

let homeScoreEle = document.getElementById('home-score')
let guestScoreEle = document.getElementById('guest-score')

function increaseHomeScoreOne() {
    homeScore += 1;
    homeScoreEle.textContent = homeScore
}

function increaseHomeScoreTwo() {
    homeScore += 2;
    homeScoreEle.textContent = homeScore
}

function increaseHomeScoreThree() {
    homeScore += 3;
    homeScoreEle.textContent = homeScore
}


function increaseGuestScoreOne() {
    guestScore += 1;
    guestScoreEle.textContent = guestScore
}

function increaseGuestScoreTwo() {
    guestScore += 2;
    guestScoreEle.textContent = guestScore
}

function increaseGuestScoreThree() {
    guestScore += 3;
    guestScoreEle.textContent = guestScore
}

