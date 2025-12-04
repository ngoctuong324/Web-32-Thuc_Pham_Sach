document.querySelectorAll(".p-card__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Đã thêm vào giỏ hàng!");
  });
});

const products = [
  "Rau củ quả",
  "Trái cây tươi",
  "Sữa tươi",
  "Bánh mì",
  "Bánh ngọt",
  "Nước giải khát",
  "Thịt tươi",
  "Hải sản",
  "Đồ đông lạnh",
  "Gia vị",
];

const searchInput = document.querySelector(".search__input");
const suggestionsList = document.querySelector(".search__suggestions");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  suggestionsList.innerHTML = "";

  if (query.length === 0) {
    suggestionsList.style.display = "none";
    return;
  }

  const matches = products.filter((item) => item.toLowerCase().includes(query));

  if (matches.length === 0) {
    suggestionsList.style.display = "none";
    return;
  }

  matches.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    li.addEventListener("click", () => {
      searchInput.value = item;
      suggestionsList.style.display = "none";
    });
    suggestionsList.appendChild(li);
  });

  suggestionsList.style.display = "block";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search")) {
    suggestionsList.style.display = "none";
  }
});
