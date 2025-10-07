// Import neeeded packages
import express from "express";
import bodyParser from "body-parser";
// Initialize the express app
const app = express();

// Set a variable to define which port to use
const port = 3000;

// Configure the express app
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Create an array to use as storage for blog posts
let posts = [];

// Set the home route
app.get('/', (req, res) => {
  res.render('index', { posts });
});

// Add a post when the form is posted to /add
app.post('/add', (req, res) => {
  const { author, title, content } = req.body;
  posts.push({
    author,
    title,
    content,
    time: new Date().toLocaleString()
  });
  res.redirect('/');
});

// Render the edit post page and pass in the proper ID
app.get('/edit/:id', (req, res) => {
  const post = posts[req.params.id];
  res.render('edit', { post, id: req.params.id });
});

// Update the post with the modified information
app.post('/edit/:id', (req, res) => {
  const { author, title, content } = req.body;
  posts[req.params.id] = {
    author,
    title,
    content,
    time: new Date().toLocaleString()
  };
  res.redirect('/');
});

// Delete a post from a given index in the array
app.post('/delete/:id', (req, res) => {
  posts.splice(req.params.id, 1);
  res.redirect('/');
});

// Start the express server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
