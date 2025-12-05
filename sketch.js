function setup() {
  createCanvas(500, 900);
  // rectMode(CENTER);
  angleMode(DEGREES);
}

function draw() {
  background(220);
  divider();
  
  // push();
  // noStroke();
  // fill(255,50,50);
  // rect(width/2-75,320,150,280,500);
  // rect(width/2-100,400,200,200,64,64,0,0);
  // fill(100,255,50);
  // rect(width/2-100,550,200,50);
  // push();
  // rotate(45);
  // rect(width/2+100,100,60,150,25);
  // fill(255,50,50);
  // rect(width/2+100,100,60,60,25,25,0,0);
  // pop();
  // fill(0);
  // circle(width/2,575,10);
  // pop();
  
  stroke(0);
  strokeWeight(2);
  
  //face shape
  push();
  fill("#00ff00");
  triangle(155,212,250,90,345,212);
  pop(); 
  
  fill("#e1f7f3")
  rect(235,212,30,90);
  rect(235,52,30,70);
  rect(218,37,65,20,3);
  push();
  noStroke();
  triangle(202,153,250,91,298,153);
  arc(218,153,32,15,0,180);
  arc(250,153,32,15,0,180);
  arc(282,153,33,15,0,180);
  rect(234,114,33,10);
  pop();
  
  //eyes and mouth
  push();
  fill(255);
  ellipse(182,178,50,25);
  ellipse(322,178,50,25);
  fill(0);
  circle(173,173,10);
  circle(333,182,10);
  line(210,189,224,197);
  line(224,197,235,189);
  line(235,189,250,197);
  line(250,197,265,189);
  line(265,189,274,197);
  line(274,197,289,189);
  pop();
  
  push();
  fill("#00ff00");
  noStroke();
  drawBubble(262,139,10);
  drawBubble(247,103,13);
  drawBubble(256,75,7);
  drawBubble(238,24,9);
  drawBubble(263,12,15);
  pop();
  
  // //little mouse mover
  // push();
  // fill(0);
  // text("(" + mouseX+","+mouseY+")",mouseX+10,mouseY-10);
  // circle(mouseX,mouseY,10);
  // pop();
  
  //bottom half done by fai
  
  let bottomTop = (height / 3) * 2;

  push();
  noStroke();
  fill("rgb(77,89,199)");
  ellipse(width / 2, bottomTop + 100, 300, 200);
  pop();

  push();
  noStroke();
  fill("rgb(77,89,199)");
  ellipse(200, bottomTop + 180, 80, 240); 
  ellipse(300, bottomTop + 180, 80, 240);
  pop();
  

  push();
  noStroke();
  fill("rgb(222,229,123)");
  ellipse(200, bottomTop + 300, 60, 60);
  ellipse(300, bottomTop + 300, 60, 60); 
  pop();
  
  //bianca's torso
  push();
  rectMode(CENTER);
  noStroke();
  fill(200,50,0);
  rect(width/2,height/2-50,250,200,90);
  rect(width/2,height/2+50,50,200,0);
  rect(width/2-100,height/2-120,200,50,50,0,0,0);
  rect(width/2+100,height/2-120,200,50,0,50,0,0);
  
  fill("#e1f7f3")
  rect(width/2,height/2-140,30,20,0,0,50,50);
  rect(width/2, height/2+100,50,70);
  rect(70,430,40,150);
  rect(430,430,40,150);
  rect(53,520,15,40,50);
  rect(70,520,15,40,50);
  rect(87,520,15,40,50);
  rect(95,500,40,15,50);
  rect(413,520,15,40,50);
  rect(430,520,15,40,50);
  rect(447,520,15,40,50);
  rect(405,500,40,15,50);
  
  fill(50,50,50);
  rect(width/2, height/2+140,50,20);
  
  fill(250,200,50);
  rect(width/2, height/2+140,20,20);
  
  pop();
  
  divider();
}

function divider(){
  push();
  noStroke();
  fill("black");
  rect(0, height/3, 500, 5);
  rect(0, height/3 * 2, 500, 5);
  pop();
}

function drawBubble(centerX,centerY,diameter){
  fill("#00ff00");
  noStroke();
  circle(centerX,centerY,diameter);
  fill(255);
  circle(centerX-2,centerY-2,diameter/2)
  
}