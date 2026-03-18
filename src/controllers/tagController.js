//imports tag service
import * as tagService from "../services/tagService.js";

//gets tag array
export const getAllTags = (req, res) => {
  const tags = tagService.getAllTags();
  res.json(tags);
};

//create a new tag
export const postTag = (req, res) => {
  const tag = tagService.postTag(req.body);
  if (tag.error) return res.status(400).json(tag);
  res.status(201).json(tag);
};

//deletes a tag
export const deleteTag = (req, res) => {
  const result = tagService.deleteTag(req.params.id);
  if (result.error) return res.status(404).json(result);
  res.json(result);
};