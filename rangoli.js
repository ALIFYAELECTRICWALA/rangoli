<html>
  <head>
    <!-- Global site tag (gtag.js) - Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=UA-114306992-1"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'UA-114306992-1');
    </script>
    <title>Rangoli maker</title>
    <meta charset="UTF-8">
    <meta name="theme-color" content="#000">
    <meta property="og:title" content="Rangoli maker" />
    <meta property="og:description" content="Convert your random doodles to awesome rangolis!">
    <meta property="og:url" content="https://savvysiddharth.github.io/rangoli-maker/" />
    <meta property="og:image" content="https://savvysiddharth.github.io/rangoli-maker/rangoli.png">
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
    <script src="lib/p5.min.js"></script>
    <script src="lib/p5.dom.min.js"></script>
    <link rel="stylesheet" href="vendors/css/ionicons.min.css">
    <link rel="stylesheet" href="style.css">
    <link rel="icon" href="random-colors.png">
  </head>
  <body>
    <div class="slider">
      <input type="range" min="4" max="20" value="5" id="myRange" onchange="setDiameterSize(this.value)">
    </div>
    <a style="margin-left: 10px;" href="https://github.com/savvysiddharth/rangoli-maker" target="_blank">
      <button id="github"> <i class="ion-social-github"></i></button>
    </a>
    <!-- <button id="download" onclick="saveCanvas('rangoli', 'png')" style="display: none">
      <i class="ion-android-download"></i>
    </button> -->
    <button id="clear" onclick="clearCanvas()">
      <i class="ion-android-refresh"></i>
    </button>
  7 changes: 0 additions & 7 deletions7  
rangoli.js
Original file line number	Diff line number	Diff line change
@@ -1,16 +1,13 @@
// const downloadbtn = document.querySelector("#download");
const clearbtn = document.querySelector("#clear");
const colorpicker = document.querySelector("#colpick");

let r,g,b;

function hideButtons() {
  // downloadbtn.style.opacity = "0";
  clearbtn.style.opacity = "0";
}

function showButtons() {
  // downloadbtn.style.opacity = "1";
  clearbtn.style.opacity = "1";
}

@@ -19,10 +16,6 @@ function setup() {
  c.style('margin','0 auto');
  background(0);
  noStroke();
  // Start with a fixed color
  // r = 102;
  // g = 78;
  // b = 174;
  doRandomColors();
  translate(width/2,height/2);
  displayInstructions();
  11 changes: 4 additions & 7 deletions11  
style.css
Original file line number	Diff line number	Diff line change
@@ -74,9 +74,6 @@ input[type="color"]::-webkit-color-swatch {
  right: 50%;
  width: 110px;
  transform: translateX(50%);
  /* background-color: red; */
  /* width: fit-content; */
  /* margin: auto; */
}

#myRange {
@@ -91,11 +88,11 @@ input[type="color"]::-webkit-color-swatch {
#myRange::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 25px; /* Set a specific slider handle width */
  height: 25px; /* Slider handle height */
  background: #bebebe; /* Green background */
  width: 25px;
  height: 25px;
  background: #bebebe;
  border-radius: 100%;
  cursor: pointer; /* Cursor on hover */
  cursor: pointer;
}

a, a:hover, a:visited, a:active {
  color: inherit;
  text-decoration: non