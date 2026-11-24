const karakters = document.getElementById('characters')


fetch('https://rickandmortyapi.com/api/character')
  .then(response => response.json())
  .then(data => {
    console.log(data.results); // Bekijk de structuur

    
for (let result of data.results) {
  console.log(result.name);

  karakters.innerHTML += `
  <article>
  <h2>${result.name}</h2>
    <img src="${result.image}" alt="" ">
  </article>
  `
  // Elk item in de array wordt elke "ronde" 
  // in variabel 'car' opgeslagen
}

    // De karakters zitten in data.results
    // Elk karakter heeft een 'name' en 'image' property
    // Toon de naam en afbeelding van elk karakter als <article> in #characters
  })
  .catch(error => console.error('Fout:', error));
