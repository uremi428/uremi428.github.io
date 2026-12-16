const menu = document.querySelector("#menu");
document.addEventListener("click", (event) => {
  const toggle = menu.contains(event.target) && menu.getAttribute("aria-expanded") === "false";
  menu.setAttribute("aria-expanded", String(toggle));
  const opener = event.target.closest("[data-open]");
  if (opener) {
    const modal = document.querySelector("#work" + opener.dataset.open);
    if (opener.matches(".stage")) {
      const sample = modal.querySelector("img");
      sample.src = opener.querySelector("img").src;
      sample.alt = pages[page];
    } else if (modal.id === "work1") {
      modal.querySelector("img").src = "whitepaper-cover.png";
      modal.querySelector("img").alt = pages[0];
    }
    if (modal.id === "work1") {
      const [first, ...rest] = modal.querySelectorAll("img");
      rest.forEach((image) => { image.hidden = image.src === first.src; });
    }
    modal.showModal();
    modal.scrollTop = 0;
  }
  if (event.target.matches("dialog")) event.target.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") menu.setAttribute("aria-expanded", "false");
});

const pages = [
  "自治体SNS広報",
  "SNS広報の課題",
  "平時と緊急時の比較",
  "投稿前の確認プロセス",
  "チャネルの使い分け",
  "自治体の運用事例",
  "運用体制の点検",
  "まとめ",
];
let page = 0;
document.querySelectorAll(".caption button").forEach((button, index) => {
  button.onclick = () => {
    page = (page + (index ? 1 : -1) + pages.length) % pages.length;
    document.querySelectorAll(".stage img").forEach((img, offset) => {
      const target = (page + offset * 3) % pages.length;
      img.src = "img/p" + (target + 1) + ".webp";
      img.alt = pages[target];
    });
    document.querySelector(".caption b").textContent = "0" + (page + 1);
    document.querySelector(".caption strong").textContent = pages[page];
  };
});
