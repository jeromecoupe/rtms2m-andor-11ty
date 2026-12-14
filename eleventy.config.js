import {characters} from "./src/_11ty/collections/characters.js";
import {seasons} from "./src/_11ty/collections/seasons.js";

export default function (eleventyConfig) {
  // Collections
  eleventyConfig.addCollection("characters", characters);
	eleventyConfig.addCollection("seasons", seasons);


  // avoid processing files with 11ty
  eleventyConfig.ignores.add("./src/assets/**/*");
  // avoid watching files for change with 11ty dev server
  eleventyConfig.watchIgnores.add("./src/assets/**/*");

  // copy files / folders
  /**
   * when you pass an object instead of a string, the key is the source
   * (what you want to copy) and the destination directory is what you
   * specify as the value (relative to your build directory)
   **/
  eleventyConfig.addPassthroughCopy("./src/assets/fonts/");
  eleventyConfig.addPassthroughCopy("./src/assets/img/");
  eleventyConfig.addPassthroughCopy("./src/assets/videos/");
  eleventyConfig.addPassthroughCopy({ "./src/static/": "./" });

  // watch compiled CSS and JS for change and reload browser
  eleventyConfig.setServerOptions({
    watch: ["./dist/assets/css/**/*.css", "./dist/assets/js/**/*.js"],
  });
}

export const config = {
  dir: {
    input: "src/",
    output: "dist/",
    data: "_data",
    includes: "_includes",
  },
  templateFormats: ["njk", "md", "html"],
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
