

const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "posts.json");

// Load posts
function loadPosts() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// Save posts
function savePosts(posts) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

// Create post
function createPost(title, content) {
  const posts = loadPosts();
  const id = posts.length ? posts[posts.length - 1].id + 1 : 1;

  const post = {
    id,
    title,
    content,
    createdAt: new Date().toISOString(),
  };

  posts.push(post);
  savePosts(posts);

  console.log(`Post created with ID ${id}`);
}

// List posts
function listPosts() {
  const posts = loadPosts();

  if (!posts.length) {
    console.log("No posts found.");
    return;
  }

  posts.forEach((p) => {
    console.log(`${p.id}: ${p.title} (${p.createdAt})`);
  });
}

// Read post
function readPost(id) {
  const posts = loadPosts();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    console.log(" Post not found.");
    return;
  }

  console.log(`\n ${post.title}`);
  console.log(`${post.createdAt}\n`);
  console.log(post.content);
}

// Delete post
function deletePost(id) {
  const posts = loadPosts();
  const filtered = posts.filter((p) => p.id !== id);

  if (posts.length === filtered.length) {
    console.log(" Post not found.");
    return;
  }

  savePosts(filtered);
  console.log(` Post ${id} deleted.`);
}

// CLI logic
const [, , command, ...args] = process.argv;

switch (command) {
  case "create":
    const [title, content] = args;
    if (!title || !content) {
      console.log("Usage: create <title> <content>");
      break;
    }
    createPost(title, content);
    break;

  case "list":
    listPosts();
    break;

  case "read":
    const readId = parseInt(args[0]);
    if (!readId) {
      console.log("Usage: read <id>");
      break;
    }
    readPost(readId);
    break;

  case "delete":
    const deleteId = parseInt(args[0]);
    if (!deleteId) {
      console.log("Usage: delete <id>");
      break;
    }
    deletePost(deleteId);
    break;

  default:
    console.log(`
Simple Blog CLI

Commands:
  create "<title>" "<content>"
  list
  read <id>
  delete <id>
`);
}