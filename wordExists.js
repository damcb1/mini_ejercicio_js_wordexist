export function wordExist(sentence, word) {
    return sentence
        .toLowerCase()
        .split(" ")
        .includes(word.toLowerCase());
}