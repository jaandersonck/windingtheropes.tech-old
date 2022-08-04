const express = require('express')
const app = express()

const port = 80

const fs = require('fs')
const path = require('path')

const publicDir = path.join(__dirname, 'public')
var blogHome;

function getPostElement(title, description, file, date) {
    return `
    <div class="post">
        <h3>${title}</h3>
        <p class="tagline noindent">${date}</p>
        <p>${description}</p>
        <a style="color:white; display: inline-block;" href="blog/${file}">read now ></a>
    </div>
    `
}

let months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sept',
    'Oct',
    'Nov',
    'Dec'
]
function loadBlog() {
    //YY MM DD
    var blog = fs.readFileSync(`${publicDir}/blog/blog.html`).toString()
    var postsList = [];
    fs.readdirSync(`${publicDir}/blog/posts`).forEach(folder => {
        const data = JSON.parse(fs.readFileSync(`${publicDir}/blog/posts/${folder}/data.json`));
        var date = data.date.split('-')
        var month = months[parseInt(date[1]) - 1]
        var day = date[2]
        var year = date[0]
        var dateString = `${month} ${day} ${year}`

        postsList.push([data.date, getPostElement(data.title, data.description, folder, dateString)])
        postsList.sort((a, b) => {
            return new Date(b[0]) - new Date(a[0])
        });

        app.get(`/blog/${folder}`, (req, res) => {
            res.sendFile(`${publicDir}/blog/posts/${folder}/post.html`)
        })

    })
    let posts = postsList.map(post => post[1]).join('\n')
    blog = blog.replace('{POSTS}', posts)
    blogHome = blog;
}

// ROUTES
app.get(`/`, (req, res) => {
    res.sendFile(`${publicDir}/index.html`)
})
app.get(`/contact`, (req, res) => {
    res.sendFile(`${publicDir}/contact.html`)
})
app.get(`/portfolio`, (req, res) => {
    res.sendFile(`${publicDir}/portfolio.html`)
})

// BLOG
loadBlog();
app.get(`/blog`, (req, res) => {
    res.send(blogHome);
})

// SOURCES
app.get(`/style.css`, (req, res) => {
    res.sendFile(`${publicDir}/style.css`)
})
fs.readdirSync(`${publicDir}/media`).forEach(file => {
    app.get(`/media/${file}`, (req, res) => {
        res.sendFile(`${publicDir}/media/${file}`)
    })
})

app.get('*', function (req, res) {
    res.send(fs.readFileSync(`${publicDir}/404.html`).toString().replace('{URL}', req.url))
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})