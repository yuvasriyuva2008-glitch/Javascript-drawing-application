alert("JavaScript Connected Successfully!");
// Get the Canvas element
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

// Get toolbar elements
const shapeSelect = document.getElementById("shape");
const colorPicker = document.getElementById("color");
const widthSlider = document.getElementById("width");
const widthValue = document.getElementById("widthValue");
const eraserButton = document.getElementById("eraser");
const clearButton = document.getElementById("clear");

// Drawing variables
let isDrawing = false;
let startX = 0;
let startY = 0;
let savedCanvas = null;
let isEraser = false;

// Canvas drawing settings
ctx.lineCap = "round";
ctx.lineJoin = "round";

// Get correct mouse/touch position
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

// Start drawing
canvas.addEventListener("pointerdown", function(event) {

    isDrawing = true;

    const position = getPosition(event);

    startX = position.x;
    startY = position.y;

    canvas.setPointerCapture(event.pointerId);

    const shape = isEraser ? "freehand" : shapeSelect.value;

    if (shape !== "freehand") {
        savedCanvas = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );
    } else {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
    }

});

// Draw while moving
canvas.addEventListener("pointermove", function(event) {

    if (!isDrawing) return;

    const position = getPosition(event);

    const currentX = position.x;
    const currentY = position.y;

    const shape = isEraser ? "freehand" : shapeSelect.value;

    ctx.strokeStyle = isEraser ? "#ffffff" : colorPicker.value;
    ctx.lineWidth = Number(widthSlider.value);

    if (shape === "freehand") {

        ctx.lineTo(currentX, currentY);
        ctx.stroke();

    } else {

        // Restore previous canvas before previewing
        ctx.putImageData(savedCanvas, 0, 0);

        ctx.beginPath();

        if (shape === "line") {

            ctx.moveTo(startX, startY);
            ctx.lineTo(currentX, currentY);

        }

        else if (shape === "rectangle") {

            ctx.rect(
                startX,
                startY,
                currentX - startX,
                currentY - startY
            );

        }

        else if (shape === "circle") {

            const radius = Math.hypot(
                currentX - startX,
                currentY - startY
            );

            ctx.arc(startX, startY, radius, 0, Math.PI * 2);

        }

        ctx.stroke();

    }

});

// Finish drawing
function stopDrawing(event) {

    if (!isDrawing) return;

    const shape = isEraser ? "freehand" : shapeSelect.value;

    if (shape !== "freehand") {

        const position = getPosition(event);

        ctx.putImageData(savedCanvas, 0, 0);

        ctx.beginPath();

        ctx.strokeStyle = colorPicker.value;
        ctx.lineWidth = Number(widthSlider.value);

        if (shape === "line") {

            ctx.moveTo(startX, startY);
            ctx.lineTo(position.x, position.y);

        }

        else if (shape === "rectangle") {

            ctx.rect(
                startX,
                startY,
                position.x - startX,
                position.y - startY
            );

        }

        else if (shape === "circle") {

            const radius = Math.hypot(
                position.x - startX,
                position.y - startY
            );

            ctx.arc(startX, startY, radius, 0, Math.PI * 2);

        }

        ctx.stroke();

    }

    isDrawing = false;
    savedCanvas = null;
    ctx.beginPath();

}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Change drawing width
widthSlider.addEventListener("input", function() {

    widthValue.textContent = widthSlider.value + " px";

});

// Eraser option
eraserButton.addEventListener("click", function() {

    isEraser = !isEraser;

    eraserButton.textContent = isEraser ? "Eraser ON" : "Eraser";

    eraserButton.style.background =
        isEraser ? "#d9534f" : "#3157c8";

});

// Clear Canvas
clearButton.addEventListener("click", function() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

});
