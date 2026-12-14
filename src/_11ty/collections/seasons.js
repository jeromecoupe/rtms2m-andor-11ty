function seasons(collection) {
	return collection.getFilteredByGlob("./src/seasons/*.md");
}

export { seasons };