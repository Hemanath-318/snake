const gameboard = document.getElementById('gameBoard');
const context = gameboard.getContext('2d');
const scoretext=document.getElementById('scoreVal');
const WIDTH=gameboard.width;
const HEIGHT=gameboard.height;
const unit=25;
let score=0;
let foodx;
let foody;
let xval=25;
let yval=0;
let active=true;
let started=false;
let snake=[{x:unit*3,y:0},
    {x:unit*2,y:0},
    {x:unit,y:0},
    {x:0,y:0}
];
window.addEventListener('keydown',keypress)
startGame();
function startGame(){
    context.fillStyle='black';
    context.fillRect(0,0,WIDTH,HEIGHT);
    //createFood();
    //displayFood();
   // displaysnake();
    //movesnake();
    createFood();
    displayFood();
    displaySnake();
}
function clearBoard(){
    context.fillStyle='black';
    context.fillRect(0,0,WIDTH,HEIGHT);
     
    
}
function createFood(){
    foodx=Math.floor(Math.random()*(WIDTH/unit))*25;
    foody=Math.floor(Math.random()*(HEIGHT/unit))*25;
}
function displayFood(){
    context.fillStyle='red';
    context.fillRect(foodx,foody,unit,unit);

}
function displaySnake(){
    context.fillStyle='aqua';
    context.strokeStyle='black'
    snake.forEach((snak)=>{
    context.fillRect(snak.x,snak.y,unit,unit);
    context.strokeRect(snak.x,snak.y,unit,unit);
    })
}
function movesnake(){
    const head={x:snake[0].x+xval,y:snake[0].y+yval}

    snake.unshift(head);
    if(snake[0].x==foodx && snake[0].y==foody)
    {   score+=1;
        createFood();
        scoretext.textContent=score;
    }
    else{
    snake.pop();
    }
}
function backtick(){
    if(active){
    setTimeout(()=>{
        clearBoard();
        displayFood();
        movesnake();
        displaySnake();
        checkgameover();
        backtick();
    },100)}
    else{
        clearBoard();
        context.font='bold 50px san-serif';
        context.fillStyle='white';
        context.textAlign='center';
        context.fillText("GAME OVER!!",WIDTH/2,HEIGHT/2);
        
       }
}

function keypress(event){
    if(!started){
       started=true;
       backtick();
    }
    const left=37;
    const up=38;
    const right=39;
    const down=40;
    switch(true)
    {
        case(event.keyCode==left && xval!=unit):
              xval=-unit;
              yval=0;
              break;
        case(event.keyCode==right && xval!=-unit):
               xval=+unit;
              yval=0;
              break; 
        case(event.keyCode==up && yval!=unit):
              xval=0;
              yval=-unit;
              break;
        case(event.keyCode==down && yval!=-unit):
              xval=0;
              yval=+unit;
              break;    
    }

}
function  checkgameover(){
    if(snake[0].x<0)
        active=false;
    else if(snake[0].x>=WIDTH)
              active=false;    
    else if(snake[0].y<0)
              active=false;
    else  if(snake[0].y>=HEIGHT) 
              active=false;
    
}
