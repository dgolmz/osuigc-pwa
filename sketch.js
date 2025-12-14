let myFont;
let particles = [];
let pg;
let bgImg;
let img;

function preload() {
  bgImg = loadImage("letterback.png");
   //myFont = loadFont('Orbitron-Bold.ttf');
  img = loadImage("title.png");
}



function setup() {
  createCanvas(820, 1180);
  rectMode(CENTER);
  noStroke();
  
  // Scroll'u kapat
  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.overflow = 'hidden';

  // HARF MASKESİ
  pg = createGraphics(width, height);
  pg.pixelDensity(1);
  pg.clear();
  //pg.textFont(myFont);
  pg.fill(255);
  pg.textStyle(BOLD);
  pg.textSize(210);

  // HARFLER ORIJINAL KODDAKI YERLERDE
  pg.text("O", 215, 220);
  pg.text("S", 670, 268);
  pg.text("U", 47, 637);
  pg.text("I", 660, 779);
  pg.text("G", 150, 1100);
  pg.text("C", 590, 1085);
  
  pg.textSize(75);
  pg.text("Letters", 304,580);

  pg.loadPixels();

  // SADECE HARFLERE PARTICLE EKLE
  let step = 5;
  let psize = 4;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {

      let index = (x + y * pg.width) * 4;

      if (pg.pixels[index] > 20) {
        particles.push({
          x: x + random(-1, 1),
          y: y + random(-1, 1),
          tx: x,
          ty: y,
          size: psize,
          color: random([
            color(0, 200, 255), // turkuaz
            color(255, 0, 0),    // saf kırmızı
            color(255),  // beyaz
            
          ])
        });
      }
    }
  }
}

function draw() {
  image(bgImg, 0, 0, width, height);
  image(img,241,450,355,303);


  //--------------------------------
  // PARTICLE TYPOGRAPHY
  //--------------------------------
  for (let p of particles) {

    // yumuşak oturma
    p.x = lerp(p.x, p.tx, 0.18);
    p.y = lerp(p.y, p.ty, 0.18);

    // mouse yaklaşınca çok az büyüt (soft)
    let d = dist(mouseX, mouseY, p.x, p.y);
    let t = constrain(map(d, 0, 250, 0, 1), 0, 1);
    let s = lerp(p.size * 3, p.size, t);  // sadece %30 büyür

    fill(p.color);
    ellipse(p.x, p.y, s, s);
  }

  //--------------------------------
  // SENİN SHAPE INTERAKSIYONLARIN
  //--------------------------------

  function dynamicFill(cx, cy) {
    let d = dist(mouseX, mouseY, cx, cy);
    let t = constrain(map(d, 0, 250, 0, 1), 0, 1);
    t = pow(t, 2.5);
    fill(lerp(250, 0, t));
  }

  function dynamicSize(cx, cy, size) {
    let d = dist(mouseX, mouseY, cx, cy);
    let t = constrain(map(d, 0, 250, 0, 1), 0, 1);
    t = pow(t, 2.0);
    return lerp(size * 1.5, size, t);
  }

  // O noktaları
  dynamicFill(267, 20);
  ellipse(267, 40, dynamicSize(267, 40, 17));
  dynamicFill(317, 20);
 ellipse(317, 40, dynamicSize(317, 40, 17));

  // S kutuları
  dynamicFill(740, 286);
  rect(740, 286, dynamicSize(740, 286, 17), dynamicSize(740, 286, 20),7);
  dynamicFill(730, 293);
  rect(730, 293, dynamicSize(730, 293, 30), dynamicSize(730, 293, 17),7);

  // U noktaları
  dynamicFill(95, 460);
  ellipse(95, 460, dynamicSize(95, 460, 17));
  dynamicFill(145, 460);
  ellipse(145, 460, dynamicSize(145,460, 17));

  // I noktası
  dynamicFill(690, 595);
  ellipse(690, 595, dynamicSize(690, 595, 17));

  // G bar
  dynamicFill(235, 925);
  rect(235, 925, dynamicSize(235, 925, 50), dynamicSize(235, 925, 15),7);

  // C bar
  dynamicFill(670, 1103);
  rect(670, 1103, dynamicSize(670, 1103, 17),dynamicSize(670, 1103, 20),7 );
  dynamicFill(660, 1110);
  rect(660, 1110, dynamicSize(660, 1110, 30), dynamicSize(660, 1110, 17),7);
}
