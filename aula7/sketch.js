var matris = [];
var branco = [255, 255, 255];
var preto = [0, 0, 0];
var alt 
var larg 

function setup() {
  createCanvas(160, 760);
  alt = windowHeight/40
  larg = windowWidth/40

  for(var i = 0; i < alt; i++){
    matris[i] = []
    for(var j = 0; j < larg; j++){
      matris[i][j] = []
      if ((j+i)% 2 == 0) matris[i][j] = branco
      else matris[i][j] = preto
    }
    
  }
}

function draw() {
  background(220);

  var x = 0; 
  var y = 0 
  for(var i = 0; i < alt; i++){
    for(var j = 0; j< larg; j++){
      fill(matris[i][j][0], matris[i][j][1], matris[i][j][2])
      rect(x, y, 40, 40);
      x+=40
    }
    x= 0
    y+=40
  }
}