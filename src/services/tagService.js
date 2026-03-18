//import service
import { removeTaskTagsByTagId } from "./taskService.js";

//tags array
export let tags = [
    {id: 1, name: "frontend"},
    {id: 2, name: "backend"},
]

//variable for automatic id increment
let tagCountId = 3;

//gets array of tags
export const getAllTags = () => {
    return tags
};

//creates a new tag
export const postTag = (data) => {
  if (!data.name || data.name.trim().length < 3) {
    return { error: "Invalid name. Names must be longer than 3 characters. " };
  }  
      const tag = {
        id: tagCountId++,
        name: data.name,
      };

        tags.push(tag);
        return tag;
      };

//deletes a tag
export const deleteTag = (tagId) => {
  const tag = tags.find((t) => t.id == tagId);
  if (!tag) return { error: "Tag not found." };

  tags = tags.filter((t) => t.id != tagId);
  removeTaskTagsByTagId(tagId); //remove tags associations

  return tag;
};