// COBALT
// 2022 CREATED BY JACK ANDERSON, WINDINGTHEROPES

const express = require('express')
const app = express()

const port = 80

// Libraries
const fs = require('fs')
const path = require('path')

const { getDateString } = require('./utils')
const { getPostElement, replaceHtml } = require('./html')

const publicDir = path.join(__dirname, '..', 'public')
const srcDir = path.join(__dirname, '..', 'src')

const blogDir = path.join(srcDir, 'blog')

const ignore = fs.readFileSync(path.join(publicDir, '.ignore')).toString().split('\n')

function loadBlog() {
    const postsDir = fs.readdirSync(`${blogDir}/posts`)
    let blogLandingHtml = fs.readFileSync(`${blogDir}/blog.html`).toString()

    var postsList = [];

    for (const folder of postsDir){ 
        // latest is reserved for the latest post route, and is skipped for good measure
        if(folder == 'latest') {continue}

        const data = JSON.parse(fs.readFileSync(`${blogDir}/posts/${folder}/data.json`));
        const dateString = getDateString(new Date(data.timestamp))

        postsList.push([data.timestamp, getPostElement(data.title, data.description, folder, dateString), folder])
        postsList.sort((a, b) => {
            return b[0] - a[0]
        });

        app.get(`/blog/${folder}`, (req, res) => {
            res.sendFile(`${blogDir}/posts/${folder}/post.html`)
        })

    }

    const posts = postsList.map(post => post[1])
    const formattedBlogLandingHtml = blogLandingHtml.replace('{POSTS}', posts.join('\n'))

    // Always redirect /blog/latest to the latest post
    const latestPostFolder = postsList.map(post => post[2])[0].toString();
    app.get('/blog/latest', (req, res) => {
        res.redirect(`/blog/${latestPostFolder}`)
    });

    app.get(`/blog`, (req, res) => {
        res.send(formattedBlogLandingHtml);
    })
}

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

// STATIC FILE SERVING FROM PUBLIC DIR
serveFiles();

// BLOG ROUTES
loadBlog();

// NOT FOUND ROUTE
app.get('*', function (req, res) {
    console.log(`(warning) ${req.url} not found`)
    res.send(replaceHtml( path.join(srcDir, '404.html'), [['{URL}', req.url]] ))
});

app.listen(port, () => {
    console.log(`(info) windingtheropes.tech listening on port ${port}`)
})