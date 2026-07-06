//  list of players - arrays
// games they play and their score - objects to group them
const scoreBoard = [{
  name: 'Bruno',
  game: 'Football',
  score: 5,
  record: true
}, {
  name: 'Marcus',
  game: 'Football',
  score: 2,
  record: false
}, {
  name: 'Lisandro',
  game: 'Tennis',
  score: 6,
  record: false
}, {
  name: 'Martinez',
  game: 'Volleyball',
  score: 10,
  record: true
}]


// create empty variable to hold the html
// create the html and storing it inside the above empty variable and loop through each list
// broke the record or not - you use if statement or ternary

function renderLeaderboard() {
  let arcadeScoreBoard = '';

  scoreBoard.forEach((player, index) => {

    let championClass = '';

    if (player.record === true) {
      championClass = 'champion-border';
    } 

    arcadeScoreBoard += `
      <div class="player-card ${championClass}">
        <div>Player: ${player.name}</div>
        <div>Game: ${player.game}</div>
        <div class="score">Score: ${player.score}</div>
        <div>
          ${player.record ? '👑 RECORD BREAKER 👑' : 'Keep Trying!'}
        </div>

        <button class="score-btn js-score-btn" data-index="${index}">+10 Points</button>
      </div>
    `;
  })

  // display it on the screen using DOM
  document.querySelector('.leaderboard-grid').innerHTML = arcadeScoreBoard;

  setUpScoreButton();
}


function setUpScoreButton() {
  const Button = document.querySelectorAll('.js-score-btn');

  Button.forEach((Button) => {
    Button.addEventListener('click', () => {
      const index = Number(Button.dataset.index);

      scoreBoard[index].score += 10;

      renderLeaderboard();
    })
  })
}
renderLeaderboard();

