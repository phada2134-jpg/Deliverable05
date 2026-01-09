function setResponsiveLevel() {
  const width = window.innerWidth;
  const body = document.body;

  body.className = "";

  if (width <= 480) {
    body.classList.add("r1");
  } else if (width <= 767) {
    body.classList.add("r2");
  } else if (width <= 1023) {
    body.classList.add("r3");
  } else if (width <= 1279) {
    body.classList.add("r4");
  } else if (width <= 1439) {
    body.classList.add("r5");
  } else {
    body.classList.add("r6");
  }
}

window.addEventListener("load", setResponsiveLevel);
window.addEventListener("resize", setResponsiveLevel);
