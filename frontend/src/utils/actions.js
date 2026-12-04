import api from "../config/api";

export const GetAction = async (url) => {
  const res = await api.get(url);
  return res.data;
};

export const PostAction = async (url, data) => {
  const res = await api.post(url, data);
  return res?.data;
};

export const PutAction = async (url, data) => {
  const res = await api.put(url, data);
  return res.data;
};

export const PatchAction = async (url, data) => {
  const res = await api.patch(url, data);
  return res.data;
};

export const DeleteAction = async (url) => {
  const res = await api.delete(url);
  return res.data;
};