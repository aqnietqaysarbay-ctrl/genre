let priceInput = document.querySelector(".priceInput");
let nameInput = document.querySelector(".nameInput");
let button = document.querySelector(".add-btn");
let total = 0;
button.addEventListener("click", function () {
  let currentprice = Number(priceInput.value);
  total += currentprice;
  let expenselist = document.querySelector(".expense-list");
  let box = document.createElement("div");
  box.innerHTML = ` <div class="expense-item">
            <span class="item-name">${nameInput.value}</span>
            <div class="item-right">
              <span class="item-amount">${priceInput.value} ₸</span>
              <button class="delete-btn">×</button>
            </div>
          </div>`;
  expenselist.appendChild(box);
  nameInput.value = "";
  priceInput.value = "";
  let all = document.querySelector(".all");
  all.textContent = total;
});
let buttondelete = document.querySelector(".delete-btn");
buttondelete.addEventListener("click", function () {
  box.delete;
});
