let basket = $("#Basket"),
halfOfBasketWidth = basket.outerWidth(true) /2,
eggs = $(".egg"),
brokenEggs = $(".brokenEgg"),
lifeScore = 5,
score =0,
highestScore = 0;


if(localStorage.getItem("highestScore") == null){
    updateHighestScore();
}else{
    highestScore = localStorage.getItem("highestScore");
    $("#HighestScore").text(highestScore);

}

$(window).mousemove(function(e){

    if(e.pageX >= halfOfBasketWidth && e.pageX <= ($(window).outerWidth(true) - halfOfBasketWidth)){
        basket.offset({
            left: e.pageX  - halfOfBasketWidth,
        });
    }

});

$("#Start").click(function(e){
    
    $(this).slideUp(1000 , function(){
            startGame();
    });

});