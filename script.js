const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth - 50;
canvas.height = 500;

let drawing = false;
let tool = "pen";

let color = "#000000";
let size = 5;

let startX, startY;

/* Color */

document.getElementById("colorPicker").addEventListener("change",e=>{
  color = e.target.value;
});

/* Brush Size */

document.getElementById("sizePicker").addEventListener("change",e=>{
  size = e.target.value;
});

/* Tools */

document.getElementById("penBtn").onclick=()=>tool="pen";

document.getElementById("eraserBtn").onclick=()=>tool="eraser";

document.getElementById("rectBtn").onclick=()=>tool="rect";

document.getElementById("circleBtn").onclick=()=>tool="circle";

document.getElementById("arrowBtn").onclick=()=>tool="arrow";

/* Mouse Down */

canvas.addEventListener("mousedown",e=>{

  drawing = true;

  startX = e.offsetX;
  startY = e.offsetY;

  ctx.beginPath();
  ctx.moveTo(startX,startY);

});

/* Mouse Move */

canvas.addEventListener("mousemove",e=>{

  if(!drawing) return;

  const x = e.offsetX;
  const y = e.offsetY;

  ctx.lineWidth = size;
  ctx.lineCap = "round";

  if(tool === "pen"){

    ctx.strokeStyle = color;

    ctx.lineTo(x,y);
    ctx.stroke();

  }

  else if(tool === "eraser"){

    ctx.strokeStyle = "white";

    ctx.lineTo(x,y);
    ctx.stroke();

  }

});

/* Mouse Up */

canvas.addEventListener("mouseup",e=>{

  drawing = false;

  const x = e.offsetX;
  const y = e.offsetY;

  ctx.strokeStyle = color;
  ctx.lineWidth = size;

  /* Rectangle */

  if(tool === "rect"){

    ctx.strokeRect(startX,startY,x-startX,y-startY);

  }

  /* Circle */

  else if(tool === "circle"){

    const radius = Math.sqrt(
      (x-startX)**2 + (y-startY)**2
    );

    ctx.beginPath();

    ctx.arc(startX,startY,radius,0,Math.PI*2);

    ctx.stroke();

  }

  /* Arrow */

  else if(tool === "arrow"){

    drawArrow(startX,startY,x,y);

  }

});

/* Arrow Function */

function drawArrow(x1,y1,x2,y2){

  const head = 10;

  const dx = x2 - x1;
  const dy = y2 - y1;

  const angle = Math.atan2(dy,dx);

  ctx.beginPath();

  ctx.moveTo(x1,y1);
  ctx.lineTo(x2,y2);

  ctx.lineTo(
    x2 - head * Math.cos(angle - Math.PI/6),
    y2 - head * Math.sin(angle - Math.PI/6)
  );

  ctx.moveTo(x2,y2);

  ctx.lineTo(
    x2 - head * Math.cos(angle + Math.PI/6),
    y2 - head * Math.sin(angle + Math.PI/6)
  );

  ctx.stroke();

}

/* Clear */

document.getElementById("clearBtn").onclick=()=>{

  ctx.clearRect(0,0,canvas.width,canvas.height);

};

/* Save PNG */

document.getElementById("saveBtn").onclick=()=>{

  const link = document.createElement("a");

  link.download = "drawing.png";

  link.href = canvas.toDataURL();

  link.click();

};

/* Save PDF */

document.getElementById("pdfBtn").onclick=()=>{

  const { jsPDF } = window.jspdf;

  const pdf = new jsPDF();

  const img = canvas.toDataURL("image/png");

  pdf.addImage(img,"PNG",10,10,180,100);

  pdf.save("drawing.pdf");

};