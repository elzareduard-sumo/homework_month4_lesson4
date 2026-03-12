// document.addEventListener("DOMContentLoaded", () => {
//   const charactersContainer = document.getElementById("characters-container");
//   fetch("data/characters.json")
//     .then((response) => {
//       if (!response.ok) {
//         throw new Error("ошибка загрузки");
//       }
//       return response.json();
//     })
//     .then((characters) => {
//       characters.forEach((character) => {
//         const card = document.createElement("div");
//         card.classList.add("character-card");
//         card.innerHTML = `<img src="${character.photoUrl}" alt="${character.name}"><h2>${character.name}</h2>
//             <div class="role">${character.role}</div>
//             <p>${character.description}</p>`;
//         charactersContainer.appendChild(card);
//       });
//     })
//     .catch((error) => {
//       console.error("Error", error);
//       charactersContainer.innerHTML = "<p>не удалось загрузить данные </p>";
//     });
// });

document.addEventListener("DOMContentLoaded", () => {
  const charactersContainer = document.getElementById("characters-container");
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "data/any.json");
  xhr.onload = () => {
    if (xhr.status === 200) {
      const characters = JSON.parse(xhr.response);
      characters.forEach((character) => {
        const card = document.createElement("div");
        card.classList.add("character-card");
        card.innerHTML = `<img src="${character.photoUrl}" alt="${character.name}"><h2>${character.name}</h2>
            <div class="role">${character.role}</div>
            <p>${character.description}</p>`;
        charactersContainer.appendChild(card);
      });
    } else {
      console.error("Error");
      charactersContainer.innerHTML = "<p>не удалось загрузить данные </p>";
    }
  };
  xhr.send();
});
