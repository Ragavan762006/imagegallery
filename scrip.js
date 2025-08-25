function upDate(previewPic) {
    console.log("Hovered:", previewPic.src);

    let imageBox = document.getElementById("image");
    let previewImg = document.getElementById("preview");
    let text = imageBox.querySelector("span");

    // Show large image inside the container
    previewImg.src = previewPic.src;
    previewImg.alt = previewPic.alt;
    previewImg.style.display = "block";

    // Hide default text
    text.style.display = "none";
}

function undo() {
    let imageBox = document.getElementById("image");
    let previewImg = document.getElementById("preview");
    let text = imageBox.querySelector("span");

    // Hide preview image
    previewImg.style.display = "none";
    previewImg.src = ""; 

    // Restore text
    text.style.display = "block";
}
