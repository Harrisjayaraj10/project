const swiper = new Swiper(".swiper", {
  loop: true,
  slidesPerView: 1,
  centeredSlides: true,
  spaceBetween: 30,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

const addTextBtn = document.getElementById("addTextBtn");
const deleteTextBtn = document.getElementById("deleteTextBtn");
const fontFamilySelect = document.getElementById("fontFamily");
const fontSizeInput = document.getElementById("fontSize");
const fontColorInput = document.getElementById("fontColor");

let selectedText = null;

addTextBtn.addEventListener("click", () => {
  const index = swiper.realIndex;
  const activeSlideLayer = document.querySelectorAll(".swiper-slide .texts-layer")[index];
  if (!activeSlideLayer) return;

  const text = document.createElement("div");
  text.classList.add("text-widget");
  text.contentEditable = true;
  text.innerText = "Double-click to edit";
  text.style.fontFamily = fontFamilySelect.value;
  text.style.fontSize = fontSizeInput.value + "px";
  text.style.color = fontColorInput.value;
  text.style.position = "absolute";
  text.style.top = "50%";
  text.style.left = "50%";
  text.style.transform = "translate(-50%, -50%)";

  activeSlideLayer.appendChild(text);
  makeDraggable(text);

  text.addEventListener("click", (e) => {
    e.stopPropagation();
    if (selectedText) selectedText.classList.remove("selected");
    selectedText = text;
    selectedText.classList.add("selected");
  });

  text.addEventListener("dblclick", () => text.focus());
});

deleteTextBtn.addEventListener("click", () => {
  if (selectedText) {
    selectedText.remove();
    selectedText = null;
  }
});

fontFamilySelect.addEventListener("change", () => {
  if (selectedText) selectedText.style.fontFamily = fontFamilySelect.value;
});
fontSizeInput.addEventListener("input", () => {
  if (selectedText) selectedText.style.fontSize = fontSizeInput.value + "px";
});
fontColorInput.addEventListener("input", () => {
  if (selectedText) selectedText.style.color = fontColorInput.value;
});

function makeDraggable(el) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  el.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
    swiper.allowTouchMove = false;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const parentRect = el.parentElement.getBoundingClientRect();
    let x = e.clientX - parentRect.left - offsetX;
    let y = e.clientY - parentRect.top - offsetY;
    x = Math.max(0, Math.min(x, parentRect.width - el.offsetWidth));
    y = Math.max(0, Math.min(y, parentRect.height - el.offsetHeight));
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.transform = "translate(0,0)";
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      swiper.allowTouchMove = true;
    }
  });
}

document.addEventListener("click", () => {
  if (selectedText) {
    selectedText.classList.remove("selected");
    selectedText = null;
  }
});
