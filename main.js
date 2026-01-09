function goToScreen(screenNumber) {
  switch (screenNumber) {
    case 1:
      window.location.href = "Screen1.html";
      break;
    case 2:
      window.location.href = "Screen2.html";
      break;
    case 3:
      window.location.href = "Screen3.html";
      break;
    case 4:
      window.location.href = "Screen4.html";
      break;
    case 5:
      window.location.href = "Screen5.html";
      break;
    case 6:
      window.location.href = "Screen6.html";
      break;
    default:
      console.error("Invalid screen number");
  }
}
