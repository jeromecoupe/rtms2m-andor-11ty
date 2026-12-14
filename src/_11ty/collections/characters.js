function characters(collection) {
  return collection.getFilteredByGlob("./src/characters/*.md");
}

export { characters };
