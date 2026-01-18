const container = document.querySelector("#clocks-container");
const button = document.querySelector("#add-clock-btn");
const selectCity = document.getElementById("city");
const selectRegion = document.getElementById("region");

let locations = Object;

async function loadLocations() {
  const response = await fetch("zonas.json");
  locations = await response.json();

  Object.keys(locations).forEach((item) => {
    const region = document.createElement("option");
    region.innerText = item;
    region.value = item;

    selectRegion.appendChild(region);
  });
}

async function loadCities() {
  selectCity.innerHTML = ``;

  locations[selectedRegion].forEach((item) => {
    const cityOption = document.createElement("option");
    cityOption.innerText = item.nome;
    cityOption.value = item.zone;

    selectCity.appendChild(cityOption);
  });

  selectCity.removeAttribute("disabled");
}

// Lista de relógios que queremos exibir (começa com o local)
let activeClocks = [];

let possibleLocations = [];

let selectedRegion;

function updateAllClocks() {
  const now = new Date();

  // Selecionamos todos os elementos de relógio criados
  const clockElements = document.querySelectorAll(".clock");

  clockElements.forEach((el, index) => {
    const zone = activeClocks[index].zone || undefined;

    // Pegamos a hora formatada para aquele fuso
    const timeString = now.toLocaleString("pt-BR", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    // Atualizamos o texto dentro do elemento
    el.querySelector(".time-display").textContent = timeString;
  });
}

// Função para renderizar os relógios na tela (chamada apenas quando adiciona novo)
function renderClockList() {
  container.innerHTML = ""; // Limpa para reconstruir

  activeClocks.forEach((clock) => {
    const newClock = document.createElement("div");
    newClock.className = "clock";

    const clockHour = document.createElement("span");
    clockHour.classList.add("clock-city");
    clockHour.innerText = `Horário ${clock.nome}`;
    newClock.appendChild(clockHour);

    const timeDisplay = document.createElement("div");
    timeDisplay.classList.add("time-display");
    newClock.appendChild(timeDisplay);

    container.appendChild(newClock);
  });

  updateAllClocks();
}

const cityNotSelected = () => {
  alert("Selecione uma cidade!");
};

function findClock(clock) {
  return clock.zone === selectCity.value;
}

selectRegion.addEventListener("change", () => {
  selectedRegion = selectRegion.value;

  if (selectedRegion !== "not-selected") {
    loadCities(selectedRegion);
  } else {
    selectCity.setAttribute("disabled", "");
    selectCity.innerHTML =
      "<option value='not-selected'>Selecione uma região</option>";
  }
});

// Evento do botão para adicionar um novo
button.addEventListener("click", () => {
  if (activeClocks.some((clock) => clock.zone === selectCity.value)) {
    alert("Já existe um relógio dessa cidade na tela!");
  } else {
    const cidade = locations[selectedRegion].find(
      (city) => city.zone === selectCity.value
    );

    activeClocks.push({ ...cidade });
    console.log(cidade);
    console.log(activeClocks);
    renderClockList();
  }
});

// Inicialização
loadLocations();
renderClockList();
setInterval(updateAllClocks, 1000);
