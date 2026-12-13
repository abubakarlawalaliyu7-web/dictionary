const wordInput = document.getElementById("word-input") as HTMLInputElement;
const searchBtn = document.getElementById("search-btn") as HTMLButtonElement;
const resultDiv = document.getElementById("result") as HTMLDivElement;

const diction = async () => {
  const word = wordInput.value.trim();

  if (!word) {
    resultDiv.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  const endPoint = ["https:/", "api.dictionaryapi.dev", "api", "v2", "entries", "en", word].join("/");
  resultDiv.innerHTML = "<p>Loading...</p>";

  try {
    const reqe = await fetch(endPoint);

    if (!reqe.ok) {
      resultDiv.innerHTML = `<p>No definition found for "${word}".</p>`;
      return;
    }

    const dat = await reqe.json();

    const fetchedWord = dat[0].word;
    const phonetic = dat[0].phonetic || "";
    const partOfSpeech = dat[0].meanings[0].partOfSpeech;
    const definition = dat[0].meanings[0].definitions[0].definition;

    resultDiv.innerHTML = `
      <h2>${fetchedWord} <small>${phonetic}</small></h2>
      <p><em>${partOfSpeech}</em></p>
      <p>${definition}</p>
    `;
  } catch (error) {
    console.log(error);
    resultDiv.innerHTML = "<p>Something went wrong. Check your connection.</p>";
  }
};

searchBtn.addEventListener("click", diction);
