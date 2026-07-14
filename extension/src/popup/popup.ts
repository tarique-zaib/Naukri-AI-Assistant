const scanButton = document.getElementById("scanBtn") as HTMLButtonElement;
const status = document.getElementById("status") as HTMLDivElement;

scanButton.addEventListener("click", () => {
    status.textContent = "Scan button clicked!";
});