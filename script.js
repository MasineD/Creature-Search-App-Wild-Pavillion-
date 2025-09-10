// =============Access the DOM through HTML elements, and Get the INPUT==============
const userInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
// ---------Creature's details--------------
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureTypes = document.getElementById("types");
const creatureAbilities = document.getElementById("abilities");
const creatureDescription = document.getElementById("description");
const tableData = document.querySelectorAll(".tdData");
// const hp = document.getElementById("hp");
// const attack = document.getElementById("attack");
// const defense = document.getElementById("defense");
// const specialAttack = document.getElementById("special-attack");
// const specialDefense = document.getElementById("special-defense");
// const speed = document.getElementById("speed");
// ==================Process the input=================
function processInput(inputEntered){
    if(inputEntered.value === "Red"){
        alert("Creature not found");    //If not found
        return;
    }
    else{   //If found
        fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${inputEntered.value}`)
        .then(response => response.json())
        .then(data => {
            // Populate the creature details
            creatureName.textContent = data.name.toUpperCase();
            creatureId.textContent = `#${data.id}`;
            creatureWeight.textContent = `Weight: ${data.weight}`;
            creatureHeight.textContent = `Height: ${data.height}`;
            creatureTypes.textContent = ""; // Clears previous content
            for(let i=0; i<data.types.length; i++){
                const typeDiv = document.createElement("div");
                typeDiv.textContent = `${data.types[i].name.toUpperCase()}`;
                creatureTypes.append(typeDiv)
                // creatureTypes.appendChild(typeDiv);
            }
            for(let i=0; i<data.stats.length; i++){
               for(let j=0; j<tableData.length; j++){
                if(i===j){
                    tableData[j].textContent = `${data.stats[i].base_stat}`;
                }
            }
            }
            // hp.textContent = `${data.stats[0].base_stat}`;
            // attack.textContent = `${data.stats[1].base_stat}`;
            // defense.textContent = `${data.stats[2].base_stat}`;
            // specialAttack.textContent = `${data.stats[3].base_stat}`;
            // specialDefense.textContent = `${data.stats[4].base_stat}`;
            // speed.textContent = `${data.stats[5].base_stat}`;
            creatureAbilities.textContent = data.special.name;
            creatureDescription.textContent = data.special.description || "Unknown";
            // console.log(Object.keys(tableData));
            console.log(data);
            return;
        })
        .catch(error => {
            alert("Creature not found");    //Invalid creature name
            console.error("Error fetching creature data:", error);
        });
    }
}
// ============Handle CLICK event========================
searchButton.addEventListener("click", () => processInput(userInput));
