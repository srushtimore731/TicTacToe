const cells = document.querySelectorAll('.cell')
const titleHeader = document.querySelector('#titleHeader')
const xPlayerDisplay = document.querySelector('#xPlayerDisplay')
const oPlayerDisplay = document.querySelector('#oPlayerDisplay')
const resetBtn = document.querySelector('#resetBtn')

//Initialise variables for the game
let player = 'X'
let isPauseGame = false
let isGameStart = false

//Array of win conditions
const inputCells = ['','','',
                    '','','',
                    '','','']

//Array of win conditions
const winConditions = [
    [1,2,3],[3,4,5],[6,7,8], //rows
    [0,3,6],[1,4,7],[2,5,8], //columns
    [0,4,8],[2,4,6] //diagonal
]

//Add click event listeners to each cells
cells.forEach((cell, index) => {
    cell.addEventListener('click', () => tapCell(cell, index))
})

function tapCell(cell, index) {
     //Ensure cell is empty and game isnt paused
     if(cell.textContent == '' &&
        !isPauseGame
     ) {
        isGameStart = true
        updateCell(cell, index)

        if(!checkWinner()){
            changePlayer()
            randomPick()

        }
    
     }
}

function updateCell(cell, index) {
    cell.textContent = player
    inputCells[index] = player
    cell.style.color = (player == 'X') ? '#1892EA' : '#A737FF'

}

function changePlayer(){
    player = (player == 'X') ? 'O' : 'X'
}

function randomPick(){
    isPauseGame = true

    setTimeout(() => {
        let randomIndex
        do {
            randomIndex = Math.floor(Math.random() * inputCells.length)

        }while(
            inputCells[randomIndex] != ''
        )

        updateCell(cells[randomIndex], randomIndex, player)
        if(!checkWinner()){
            changePlayer()
            isPauseGame = false
            return
        }
        player = (player == 'X') ? 'O' : 'X'

    },1000)

    
}

function checkWinner() {
    for(const [a,b,c] of winConditions){
        //check each winning condition
        if(inputCells[a] == player &&
            inputCells[b] == player &&
            inputCells[c] == player 
        ) {
            declareWinner([a,b,c])
            return true
        }

    }
    //Check for a draw(all cells r filled)
    if(inputCells.every(cell => cell != '')){
        declareDraw()
        return true
    }
}

function declareWinner(winningIndices){
    titleHeader.textContent = `${player} Win`
    isPauseGame = true

    //Highlight winning cells
    winningIndices.forEach((index) =>
        cells[index].style.background = '#2A2343'
)
resetBtn.style.visibility = 'visible'

}

function declareDraw(){
    titleHeader.textContent = 'Draw!'
    isPauseGame = true
    resetBtn.style.visibility = 'visible'
}

function choosePlayer(){
    if(!isGameStart){
        player = selectedPlayer
        if(player == 'X'){
            xPlayerDisplay.classList.add('player-active')
            oPlayerDisplay.classList.remove('player-active')
        }else{
            xPlayerDisplay.classList.remove('player-active')
            oPlayerDisplay.classList.add('player-active')

        }
    }
}
resetBtn.addEventListener('click', () => {
    resetBtn.style.visibility = 'hidden'
    inputCells.fill('')
    cells.forEach(cell => {
        cell.textContent = ''
        cell.style.background = ''
    })
    isPauseGame = false
    isGameStart = false
    titleHeader.textContent = 'Choose'

})