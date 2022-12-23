// COBALT
// 2022 CREATED BY JACK ANDERSON, WINDINGTHEROPES
// SERVER IS GENERALLY DEPECATED IN FAVOUR OF BUILDING
const express = require('express')
const app = express()

// Libraries
const fs = require('fs')
const path = require('path')
const port = parseInt(fs.readFileSync(path.join(__dirname, 'port')).toString().trim())

const { getDateString } = require('./utils')
const { getPostElement, replaceHtml, format: parse, importhtml } = require('./html')

const publicDir = path.join(__dirname, 'public')
const srcDir = path.join(__dirname, 'src')

const blogDir = path.join(srcDir, 'blog')

function loadBlog() {
    const postsDir = fs.readdirSync(`${blogDir}/posts`)
    let blogLandingHtml = fs.readFileSync(`${blogDir}/blog.html`).toString()

    var postsList = [];

    for (const folder of postsDir){ 
        // latest is reserved for the latest post route, and is skipped for good measure
        if(folder == 'latest') {continue}
        
        // Get the .post file in the directory, if it exists.

        const data = JSON.parse(fs.readFileSync(path.join(blogDir, 'posts', folder, 'data.json')));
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
    const latestPost = postsList.map(post => post[2])[0].toString();
    app.get('/blog/latest', (req, res) => {
        res.redirect(`/blog/${latestPost}`)
    });

    app.get(`/blog`, (req, res) => {
        res.send(formattedBlogLandingHtml);
    })
}

function serveFiles()
{   
    function readDir(dir) {
        let dirFiles = fs.readdirSync(dir)
        let safePath = dir.replace(`${publicDir}`, '')
        for (let file of dirFiles) {
            let relativePath = path.join(safePath, file).replace(/\\/g, '/')
            if (fs.lstatSync(path.join(dir, file)).isDirectory()) {
                if(fs.existsSync(path.join(dir, file, 'index.html')))
                {
                    app.get(`/${dir}/${file}`, (req, res) => {
                        res.sendFile(fs.existsSync(path.join(dir, file, 'index.html')))
                    })
                }
                readDir(path.join(dir, file))
                continue;
            }

            // Safe path is the path that will be used in the route, and relativepath is the exact path of the item relative to the public directory.
            // Safe path removes .html for cleaner routes, but relative path still needs this to serve the associated file.
            let safeFilePath = relativePath;
            if (safeFilePath.endsWith('.htmlx')) {
                safeFilePath = safeFilePath.replace('.htmlx', '')
                const htmlxContent = fs.readFileSync(path.join(publicDir, relativePath)).toString()
                const footer = importhtml('src/footer.html')
                const nav = importhtml('src/nav.html')
                const parsedHtmlxContent = parse(htmlxContent, {footer, nav})
                app.get(`/${safeFilePath}`, (req, res) => {
                    res.send(parsedHtmlxContent)
                })
            }
            else {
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