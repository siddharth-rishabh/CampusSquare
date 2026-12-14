import users from "./db/users.js";
import posts from "./db/posts.js";
import comments from "./db/comments.js";

function getUserById(userId){
    return users.find(user=> user.id === userId)
}

export default {getUserById};