import axiosClient from "./axiosClient";

export const fetchArticles = async () => {
  const res = await axiosClient.get("/help/getallarticle");
  return res.data;
};

export const fetchArticleBySlug = async (slug) => {
  const res = await axiosClient.get(`/help/slug/${slug}`);
  return res.data;
};

export const fetchArticlesByCategory = async (category) => {
  const res = await axiosClient.get(`/help/category/${category}`);
  return res.data;
};

export const searchArticles = async (query) => {
  const res = await axiosClient.get(`/help/search?q=${query}`);
  return res.data;
};

export const fetchPromotedArticles = async () => {
  const res = await axiosClient.get("/help/promoted");
  return res.data;
};

export const markHelpful = async (slug, helpful = true) => {
  const res = await axiosClient.post("/help/helpful", { slug, helpful });
  return res.data;
};