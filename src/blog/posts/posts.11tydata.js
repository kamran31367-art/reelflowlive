module.exports = {
  layout: "layouts/post.njk",
  contentType: "post",
  ldType: "post",
  ogType: "article",
  sitemap: true,
  mainClass: "wrap",
  author: "ReelFlow Live Team",
  tags: ["posts"],
  eleventyComputed: {
    permalink: (data) => (data.draft === true ? false : `/blog/${data.page.fileSlug}/`),
    eleventyExcludeFromCollections: (data) => data.draft === true,
    ogTitle: (data) => data.metaTitle || data.title,
    ogDescription: (data) => data.metaDescription || data.description
  }
};
