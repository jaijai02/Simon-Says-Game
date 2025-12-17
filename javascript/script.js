let colors = [
    'green',
    'red',
    'black',
    'blue'
]

let startGame = false
let rotating = false

var time = ""

let clicked = 0
let levelCount = 1

let system_Color_Sequence = []
let clicked_Color_Sequence = []

let root = document.getElementById('root')

let current_Sequence_Display = document.createElement('div')

current_Sequence_Display.style.textTransform = 'uppercase'
current_Sequence_Display.style.height = '50px'
current_Sequence_Display.style.width = '100%'
current_Sequence_Display.style.display = 'flex'
current_Sequence_Display.style.alignItems = 'center'
current_Sequence_Display.style.justifyContent = 'center'
current_Sequence_Display.style.fontSize = '30px'
current_Sequence_Display.style.fontWeight = 'bold'
current_Sequence_Display.style.color = 'green'


let click_Count_Display = document.createElement('div')


click_Count_Display.style.textTransform = 'uppercase'
click_Count_Display.style.height = '50px'
click_Count_Display.style.width = '100%'
click_Count_Display.style.display = 'flex'
click_Count_Display.style.alignItems = 'center'
click_Count_Display.style.justifyContent = 'center'
click_Count_Display.style.fontSize = '30px'
click_Count_Display.style.fontWeight = 'bold'
click_Count_Display.style.color = 'red'


let levels = document.createElement('div')


levels.style.textTransform = 'uppercase'
levels.style.height = '50px'
levels.style.width = '100%'
levels.style.display = 'flex'
levels.style.alignItems = 'center'
levels.style.justifyContent = 'center'
levels.style.fontSize = '30px'
levels.style.fontWeight = 'bold'
levels.style.color = 'blue'





var passed = document.createElement('div')

passed.style.display = 'none'
passed.style.textAlign = 'center'
passed.style.fontSize = '30px'
passed.style.padding = '10px'
passed.style.color = 'green'
passed.style.marginTop = '30px'
passed.style.fontWeight = 'bold'



// main Container
let mainContainer = document.createElement('main')


mainContainer.style.width = '100%'
mainContainer.style.margin = 'auto'


root.appendChild(mainContainer)




// header
let header = document.createElement('h1')
header.innerText = 'Simon Says Game'
header.style.textAlign = 'center'
header.style.color = 'green'
header.style.marginTop = '30px'
mainContainer.append(header)



// color div 
let colorContainer_div = document.createElement('div')

colorContainer_div.style.height = '250px'
colorContainer_div.style.width = '100%'
colorContainer_div.style.marginTop = '100px'
colorContainer_div.style.alignItems = 'center'
colorContainer_div.style.display = 'flex'
colorContainer_div.style.justifyContent = 'space-around'

mainContainer.append(colorContainer_div)




function nextLevel() {

    clicked_Color_Sequence = []

    levelCount++

    // click_Count_Display.innerText = `Click Count :${click_Count_Display.length}`

    levels.innerText = `Level ${levelCount}`
    passed.style.display = 'block'
    
    // console.log(`level ${levelCount} passed `);

    passed.innerText = 'Hurray ! You Win ! Moved to Next Level'



    clicked = 0

    time = setTimeout(() => {

        passed.innerText = ''
    }, 1500);


    randomGenerator()
}




function youLose() {

    startGame = false

    console.log('Game Over! ')

    passed.style.display = 'block'
    passed.innerText = ' You Lose! Press Start to Restart The Game '

    clicked_Color_Sequence = []
    system_Color_Sequence = []


    levelCount = 1
    clicked = 0


    levels.innerText = `Level ${levelCount}`
    current_Sequence_Display.innerText = `Current Sequence :-`
    click_Count_Display.innerText = `Click Count :`

}



function clicking_Color(event) {

    if (!startGame) return
    

    let clicking_Color = event.currentTarget.id

    // console.log(clicking_Color);

    clicked_Color_Sequence.push(clicking_Color)

    // console.log(clicked_Color_Sequence);

    click_Count_Display.innerText = `Click Count : ${clicked_Color_Sequence.length}`

    current_Sequence_Display.innerText = `Current Sequence :- ${clicked_Color_Sequence} `

    let current_index = clicked_Color_Sequence.length - 1

    console.log(current_index);
    

    if (clicking_Color !== system_Color_Sequence[current_index]) {

        youLose()
        return
    }




    if (clicked_Color_Sequence.length === system_Color_Sequence.length) {

        startGame = false
        clearTimeout(time)
        nextLevel()

    }
}

function blink_Color(ele) {

    ele.style.opacity = 0


    setTimeout(() => {
        ele.style.opacity = 1


    }, 400)


}

function randomGenerator() {


    let random_Number = Math.floor(Math.random() * colors.length)
    let new_Color = colors[random_Number]

    system_Color_Sequence.push(new_Color)

    console.log(system_Color_Sequence);

    let i = 0


    setInterval(() => {

        let color_Flash = system_Color_Sequence[i]
        let element = document.getElementById(color_Flash)

        if (element) {
            blink_Color(element)
        }

        i++


        if (system_Color_Sequence.length <= i) {
            clearInterval()
            startGame = true
        }
    }, 1000)


}


colors.forEach((ele, i) => {


    let colorContainer = document.createElement('div')
    // colorContainer.style.border = '1px solid green'
    colorContainer.style.height = '200px'
    colorContainer.style.width = '200px'
    colorContainer.style.cursor = 'pointer'
    colorContainer.style.backgroundColor = colors[i]

    colorContainer.style.transform = 'rotate(0deg)'

    
    
    
    colorContainer.id = colors[i]
    
    colorContainer.addEventListener('click', clicking_Color)
    
    rotating= true
    console.log(rotating);
    // console.log(startGame);
    
    
    
    if(rotating == true || startGame == true){

        colorContainer.classList.add('rotating-container');

        setInterval(() => {
            colorContainer.classList.add('rotated');
    
        }, 1000);
    }
    colorContainer_div.appendChild(colorContainer)


})

// start button div

let start_Button_div = document.createElement('div')

start_Button_div.style.width = '100%'
start_Button_div.style.display = 'flex'
start_Button_div.style.flexDirection = 'column'
start_Button_div.style.alignItems = 'center'
start_Button_div.style.justifyContent = 'center'
start_Button_div.style.marginTop = '100px'


mainContainer.append(start_Button_div)

let start_Button = document.createElement('button')

start_Button.innerText = 'Start Game'
start_Button.style.minWidth = '200px'
start_Button.style.height = '40px'
start_Button.style.backgroundColor = 'green'
start_Button.style.color = 'white'
start_Button.style.cursor = 'pointer'
start_Button.style.marginTop = '50px'

start_Button_div.appendChild(start_Button)

// Start Button 

start_Button.addEventListener('click', () => {

    startGame = true


    clicked_Color_Sequence = []
    system_Color_Sequence = []
    clicked = 0
    levelCount = 1
    passed.style.display = 'none'

    current_Sequence_Display.innerText = `Current Sequence :-`
    click_Count_Display.innerText = `Click Count :`
    levels.innerText = `Level ${levelCount}`

    start_Button_div.appendChild(current_Sequence_Display)
    start_Button_div.appendChild(click_Count_Display)
    start_Button_div.appendChild(levels)
    start_Button_div.append(start_Button)

    randomGenerator()

})

mainContainer.append(passed)