function omikujishow(){
    var omikujiImages = new Array("daikiti.png","tyuukiti.png","tyuukiti.png","syoukiti.png","syoukiti.png","kiti.png","kiti.png","kyou.png");
    var number1 = Math.random();
    var number2 = number1 * 8;
    var number = Math.floor(number2);
    var message = omikujiImages[number];
    var object = document.getElementById("fortune-result");
    object.innerHTML = `<img src="${omikujiImages[number]}" alt="おみくじ結果" style="width:500px; height:auto">`;
}