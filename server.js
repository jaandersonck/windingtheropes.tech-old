const e = require('express')
const express = require('express')
const app = express()

const port = 80

const fs = require('fs')
const { platform } = require('os')
const path = require('path')

const publicDir = path.join(__dirname, 'public')
var blogHome;

function getPostElement(title, description, file, date, author) {
    return `
    <div class="post">
        <h3>${title}</h3>
        <p class="date noindent">${date}</p>
        <p>${description}</p>
        <a style="color:white" href="blog/${file}">read now ></a>
    </div>
    `
}

function getDateString(d) {
    let months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec'
    ]
    // yyyy-mm-dd
    const DATE = d.toISOString().split('T')[0].split('-');
    
    const month = DATE[1] // returns the actual month number, not the index
    const day = DATE[2]
    const year = DATE[0]

    // since this is the actual month number and not the index we need to subtract 1 to make it the index (since there's no month 0)
    return `${months[parseInt(month)-1]} ${day} ${year}`
}
function loadBlog() {
    //YY MM DD
    var blog = fs.readFileSync(`${publicDir}/blog/blog.html`).toString()
    var postsList = [];
    let postsDir = fs.readdirSync(`${publicDir}/blog/posts`)
    for (let folder of postsDir){ 
        if(folder == 'latest') {continue}
        const data = JSON.parse(fs.readFileSync(`${publicDir}/blog/posts/${folder}/data.json`));
        let dateString = getDateString(new Date(data.timestamp))

        postsList.push([data.timestamp, getPostElement(data.title, data.description, folder, dateString), folder])
        postsList.sort((a, b) => {
            return b[0] - a[0]
        });

        app.get(`/blog/${folder}`, (req, res) => {
            res.sendFile(`${publicDir}/blog/posts/${folder}/post.html`)
        })

    }
    let posts = postsList.map(post => post[1])

    // Always redirect /blog/latest to the latest post
    let latestPostFolder = postsList.map(post => post[2])[0].toString();
    app.get('/blog/latest', (req, res) => {
        res.redirect(`/blog/${latestPostFolder}`)
    });

    blog = blog.replace('{POSTS}', posts.join('\n'))
    blogHome = blog;
}

// ROUTES



const ignore = fs.readFileSync(path.join(publicDir, '.ignore')).toString().split('\n')
function includesIgnore(str, dir = false) {
    if (dir) {
        for (let i in ignore) {
            if (`${str}/`.includes(ignore[i])) {
                return true;
            }
        }
    }
    else {
        for (let i in ignore) {
            if (str.includes(ignore[i])) {
                return true;
            }
        }
    }
    return false;
}
function serveFiles()
{   
    function readDir(dir) {
        let dirFiles = fs.readdirSync(dir)
        let safePath = dir.replace(`${publicDir}`, '')
        for (let file of dirFiles) {
            let relativePath = path.join(safePath, file).replace(/\\/g, '/')
            if (fs.lstatSync(path.join(dir, file)).isDirectory()) {
                if (includesIgnore(file, true)) {
                    continue;
                }
                readDir(path.join(dir, file))
                continue;
            }
            else {
                if (includesIgnore(file) || file == '.ignore') {
                    continue;
                }
            }
    
            // Safe path is the path that will be used in the route, and relativepath is the exact path of the item relative to the public directory.
            // Safe path removes .html for cleaner routes, but relative path still needs this to serve the associated file.
            let safeFilePath = relativePath;
            if (safeFilePath.endsWith('.html')) {
                safeFilePath = safeFilePath.replace('.html', '')
            }
            if (safeFilePath.startsWith('/')) {
                safeFilePath = safeFilePath.substring(1)
            }
            app.get(`/${safeFilePath}`, (req, res) => {
                res.sendFile(`${publicDir}/${relativePath}`)
            })
        }
    }
    readDir(publicDir);
}
// ROOT
app.get(`/`, (req, res) => {
    res.sendFile(`${publicDir}/index.html`)
})
// SIMPLE ROUTES UNDER PUBLIC FOLDER
serveFiles();


// BLOG/ ROUTES
loadBlog();
app.get(`/blog`, (req, res) => {
    res.send(blogHome);
})

// 404 ROUTE
app.get('*', function (req, res) {
    res.send(fs.readFileSync(`${publicDir}/404.html`).toString().replace('{URL}', req.url))
});

app.listen(port, () => {
    console.log(`windingtheropes.tech listening on port ${port}.`)
})