/**
 * Get posts from API
 * Eleventy treats dynamic data files as static ones
 * - on build it will ping the API
 * - it will get back some data (or an error)
 * - it will make the JSON data available for you to
 *   display in your templates as though it was a static JSON file
 *
 * Uses try ... catch [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch]
 *
 * @returns {object} - JSON object as reponse from the API
 */
async function getReviews() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments?_limit=10",
    );
    const reviews = await response.json();
    return reviews;
  } catch (error) {
    console.log(error);
  }
}

export default getReviews();
