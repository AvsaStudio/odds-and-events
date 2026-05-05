let odds = [];
let evens = [];
let bank = [];

//Select app
const app = document.querySelector("#app");

// State change function
function addNumber(number) {
  bank.push(number);
}

function sortOne() {
  const number = bank.shift();

  if (number === undefined) return;

  if (number % 2 === 0) {
    evens.push(number);
  } else {
    odds.push(number);
  }
}

function sortAll() {
  while (bank.length > 0) {
    sortOne();
  }
}

// components

function NumberList(title, numbers) {
  const section = document.createElement("section");

  const heading = document.createElement("h2");
  heading.textContent = title;

  const box = document.createElement("div");
  box.className = "number-box";
  box.textContent = numbers.join(" ");

  section.append(heading, box);

  return section;
}

function Form() {
  const form = document.createElement("form");

  const label = document.createElement("label");
  label.textContent = "Add a number to the bank";

  const input = document.createElement("input");
  input.type = "number";
  input.name = "number";

  const addButton = document.createElement("button");
  addButton.textContent = "Add number";

  const sortOneButton = document.createElement("button");
  sortOneButton.type = "button";
  sortOneButton.textContent = "Sort 1";

  const sortAllButton = document.createElement("button");
  sortAllButton.type = "button";
  sortAllButton.textContent = "Sort All";

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const number = Number(formData.get("number"));

    if (!Number.isNaN(number)) {
      addNumber(number);
    }

    form.reset();
    render();
  });

  sortOneButton.addEventListener("click", function () {
    sortOne();
    render();
  });

  sortAllButton.addEventListener("click", function () {
    sortAll();
    render();
  });

  label.append(input);
  form.append(label, addButton, sortOneButton, sortAllButton);

  return form;
}

// Render
function render() {
  app.innerHTML = "";

  const title = document.createElement("h1");
  title.textContent = "Odds and Events";

  app.append(
    title,
    Form(),
    NumberList("Bank", bank),
    NumberList("Odds", odds),
    NumberList("Evens", evens)
  );
}

render();
