var images = document.querySelectorAll(".img");

var image = new Image();
image.onload = cutImageUp;
image.src = "download.jpg";

document.getElementById("image_input").addEventListener("change", (e) => {
  console.log("change");
  image.src = URL.createObjectURL(e.target.files[0]);

  imagePieces = [];

  renderImage();
});

const numColsToCut = 3;
const numRowsToCut = 3;
const widthOfOnePiece = image.width / 3;
const heightOfOnePiece = image.height / 3;

var imagePieces = [];

function shuffle() {
  console.log("shuffle");

  let currentIndex = imagePieces.length;

  while (currentIndex != 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [imagePieces[currentIndex], imagePieces[randomIndex]] = [
      imagePieces[randomIndex],
      imagePieces[currentIndex],
    ];
  }

  renderImage();
}

const renderImage = () => {
  images.forEach((item, index) => {
    item.src = imagePieces[index];
  });
};

function cutImageUp() {
  for (var x = 0; x < numColsToCut; ++x) {
    for (var y = 0; y < numRowsToCut; ++y) {
      var canvas = document.createElement("canvas");
      canvas.width = widthOfOnePiece;
      canvas.height = heightOfOnePiece;
      var context = canvas.getContext("2d");
      context.drawImage(
        image,
        x * widthOfOnePiece,
        y * heightOfOnePiece,
        widthOfOnePiece,
        heightOfOnePiece,
        0,
        0,
        canvas.width,
        canvas.height
      );
      imagePieces.push(canvas.toDataURL());
    }
  }

  renderImage();
}

let dragindex = 0;
let clone = "";

function drag(e) {
  e.dataTransfer.setData("text", e.target.id);
}

function allowDrop(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  clone = e.target.cloneNode(true);

  let data = e.dataTransfer.getData("text");

  if (clone.id !== data) {
    let nodelist = document.getElementById("game").childNodes;

    for (let i = 0; i < nodelist.length; i++) {
      if (nodelist[i].id === data) {
        dragindex = i;
      }
    }

    document
      .getElementById("game")
      .replaceChild(document.getElementById(data), e.target);
    document
      .getElementById("game")
      .insertBefore(
        clone,
        document.getElementById("game").childNodes[dragindex]
      );

    document;
    document.getElementById(data).classList.add("animate");

    setTimeout(() => {
      document.getElementById(data).classList.remove("animate");
    }, 500);
  }
}
