let current = 1;
const total = 5;

function nextStage() {
  document.getElementById("stage" + current).classList.remove("active");
  current++;
  document.getElementById("stage" + current).classList.add("active");
  updateProgress();
}

function updateProgress() {
  let percent = ((current - 1) / total) * 100;
  document.getElementById("progressBar").style.width = percent + "%";
}

function finish() {
  document.getElementById("stage5").classList.remove("active");
  document.getElementById("result").classList.add("active");

  let name = document.getElementById("name").value;
  document.getElementById("resultText").innerText =
    "Thanks " + name + "! We will contact you soon.";

  document.getElementById("progressBar").style.width = "100%";
}
