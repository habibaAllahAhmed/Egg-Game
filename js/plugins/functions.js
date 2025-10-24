
function startGame(){
    moveEgg(eggs[0] , (Math.random() * 2 + 1));
    moveEgg(eggs[1] , (Math.random() * 3 + 1));
    moveEgg(eggs[2] , (Math.random() * 1 + 1));

    checkIsEggHunted(eggs[0]);
    checkIsEggHunted(eggs[1]);
    checkIsEggHunted(eggs[2]);

    let theGame = requestAnimationFrame(startGame);

    if(lifeScore <= 0){
        cancelAnimationFrame(theGame);
        $("#Start").text("Game Over Try Again! ^-^").slideDown(1000);
        if(highestScore > localStorage.getItem("highestScore")){
            updateHighestScore();
        }
    }
}

function moveEgg( egg , speed){
    let topOfEgg = $(egg).offset().top,
    distanceMove = Math.random() * speed + 1,
    bottomOfBasket = basket.offset().top + basket.outerHeight(true),
    indexOfEgg = eggs.index(egg);

    if(topOfEgg <= bottomOfBasket ){
        $(egg).offset({
            top: topOfEgg + distanceMove
        });
    }else{
        if(lifeScore > 0){
            resetPositionEgg(egg);
            brokenEggs.eq(indexOfEgg).fadeIn(10).delay(500).fadeOut(500);
            $("#LifeScore").text(--lifeScore)
        }
    }

}

function resetPositionEgg(egg){
            $(egg).offset({
            top: 200
        });
}

function resetGame(){

    eggs.each(function(index ,ele){
        resetPositionEgg(ele);      
    });

    lifeScore = 5;
    score = 0;
    $("#LifeScore").text(lifeScore);
    $(".score").text(score);
    
}

function checkIsEggHunted(egg){
    if(collision(egg , basket)){
        $(".score").text(++score);
        resetPositionEgg(egg);
        if(score > highestScore){
            $("#HighestScore").text(++highestScore);
        }
    }
}

function collision(item1 , item2){
    let t1 = $(item1).offset().top,
        l1 = $(item1).offset().left,
        b1 = t1 + $(item1).outerHeight(true),
        r1 = l1 + $(item1).outerWidth(true),

        t2 = $(item2).offset().top,
        l2 = $(item2).offset().left,
        b2 = t2 + $(item2).outerHeight(true),
        r2 = l2 + $(item2).outerWidth(true);

        if(b2 < t1 || l2 > r1 || t2 > b1 || r2 < l1){
            return false
        }else{
            return true
        }

}

function updateHighestScore(){
        localStorage.setItem("highestScore" , highestScore);
    $("#HighestScore").text(highestScore);
}