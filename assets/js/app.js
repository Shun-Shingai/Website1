const btn = document.querySelector("#changeTitle");
const title = document.querySelector(".section-headline");

btn.addEventListener("click", () => {
  title.textContent = "About（変更した）";
});

const form = document.querySelector("form");
const nameInput = document.querySelector("#name");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    alert("名前を入力してください");
    return;
  }

  alert(name + " さん、送信ありがとう！");
});

