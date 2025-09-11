let cropper;
let scaleX = 1, scaleY = 1;

const fileInput = document.getElementById('fileInput');
const cropModal = document.getElementById('cropModal');
const cropImage = document.getElementById('cropImage');
fileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  fileInput.style.display = 'none';
  const url = URL.createObjectURL(file);
  cropImage.src = url;
  cropModal.style.display = 'flex';

  cropImage.onload = () => {
    if (cropper) cropper.destroy();
    cropper = new Cropper(cropImage, {
      aspectRatio: 1,
      viewMode: 1
    });
  };
});
document.getElementById('zoomSlider').addEventListener('input', e => {
  cropper.zoomTo(parseFloat(e.target.value));
});
document.getElementById('rotateSlider').addEventListener('input', e => {
  cropper.rotateTo(parseInt(e.target.value));
});
document.getElementById('flipH').addEventListener('click', () => {
  scaleX = -scaleX;
  cropper.scaleX(scaleX);
});
document.getElementById('flipV').addEventListener('click', () => {
  scaleY = -scaleY;
  cropper.scaleY(scaleY);
});
document.getElementById('cancelCrop').addEventListener('click', () => {
  cropModal.style.display = 'none';
});
document.getElementById('confirmCrop').addEventListener('click', () => {
  const canvas = cropper.getCroppedCanvas({
    width: 500,
    height:500
  });
  previewImage.src = canvas.toDataURL('image/png', 1.0);
  cropModal.style.display = 'none';
});
document.addEventListener("DOMContentLoaded", () => {
  const inputText = document.querySelector(".item-input .text");
  const openBtn = document.querySelector(".isOpen");
  const modal = document.querySelector(".demoModal");
  const cancelBtn = document.querySelector(".demoModal-btn__Cancel");
  const saveBtn = document.querySelector(".demoModal-btn__Save");

  const modalText = document.querySelector("#previewModalText");
  const modalImg = document.querySelector("#reviewImage");

  openBtn.addEventListener("click", () => {
    modalText.value = inputText.value;
    modalImg.src = previewImage.src;
    modal.classList.add("active");
  });

  cancelBtn.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  saveBtn.addEventListener("click", () => {
   const modalBody = document.querySelector(".demoModal-body");

  html2canvas(modalBody).then(canvas => {
    const link = document.createElement("a");
    link.download = "avatar_with_text.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
    modal.classList.remove("active");
  });
});
