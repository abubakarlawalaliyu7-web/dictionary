var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const wordInput = document.getElementById("word-input");
const searchBtn = document.getElementById("search-btn");
const resultDiv = document.getElementById("result");
const diction = () => __awaiter(void 0, void 0, void 0, function* () {
    const word = wordInput.value.trim();
    if (!word) {
        resultDiv.innerHTML = "<p>Please enter a word.</p>";
        return;
    }
    const endPoint = ["https:/", "api.dictionaryapi.dev", "api", "v2", "entries", "en", word].join("/");
    resultDiv.innerHTML = "<p>Loading...</p>";
    try {
        const reqe = yield fetch(endPoint);
        if (!reqe.ok) {
            resultDiv.innerHTML = `<p>No definition found for "${word}".</p>`;
            return;
        }
        const dat = yield reqe.json();
        const fetchedWord = dat[0].word;
        const phonetic = dat[0].phonetic || "";
        const partOfSpeech = dat[0].meanings[0].partOfSpeech;
        const definition = dat[0].meanings[0].definitions[0].definition;
        resultDiv.innerHTML = `
      <h2>${fetchedWord} <small>${phonetic}</small></h2>
      <p><em>${partOfSpeech}</em></p>
      <p>${definition}</p>
    `;
    }
    catch (error) {
        console.log(error);
        resultDiv.innerHTML = "<p>Something went wrong. Check your connection.</p>";
    }
});
searchBtn.addEventListener("click", diction);
export {};
//# sourceMappingURL=tsProject.js.map