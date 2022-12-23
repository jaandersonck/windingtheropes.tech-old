// COBALT
// 2022 CREATED BY JACK ANDERSON, WINDINGTHEROPES

const express = require('express')
const app = express()
// Libraries
const fs = require('fs')
const { dirname } = require('path')
const path = require('path')
const port = parseInt(fs.readFileSync(path.join(__dirname, 'port')).toString().trim())

const { replaceHtml } = require('./html')

const buildDir = path.join(__dirname, 'build', 'public')

// ROOT
app.get(`/`, (req, res) => {
    return res.sendFile(path.join(buildDir, 'index.html'))
})

// BLOG LANDING
app.get(`/blog`, (req, res) => {
    return res.sendFile(path.join(buildDir, 'blog', 'index.html'))
})

function serveFiles()
{   
    function readDir(dir) {
        let dirFiles = fs.readdirSync(dir)
        let safePath = dir.replace(`${buildDir}`, '')
        for (let file of dirFiles) {
            let relativePath = path.join(safePath, file).replace(/\\/g, '/')
            if (fs.lstatSync(path.join(dir, file)).isDirectory()) {
                // if the folder contains an index.html, make it the route root
                if(fs.existsSync(path.join(dir, file, 'index.html')))
                {
                    app.get(`/${file}`, (req, res) => {
                        res.sendFile(`${buildDir}/${path.join(relativePath, 'index.html')}`)
                    })
                }
                readDir(path.join(dir, file))
                continue;
            }
            
            // Truncated path is the cleaned up relative path: initial / removed so it can be substituted into the app.get like `/${truncatedPath}`, .html removed from the end
            // Relative path is relative to the public dir, and is the path combined with public dir used to serve files

            // if(file.toLowerCase().endsWith("index.html")) continue

            const truncatedPath = (() => {
                let t = relativePath
                t = (() => {
                    if(t.endsWith('.html')) {
                        let s = t.split('.')
                        s.pop()
                        s = s.join('.')
                        return s
                    }
                    return t
                })()
                
                if(t.startsWith('/')) t = t.substring(1)
                return t
            })();
        
            app.get(`/${truncatedPath}`, (req, res) => {
                res.sendFile(`${buildDir}/${relativePath}`)
            })
        }
    }
    readDir(buildDir);
}
serveFiles()

function getBlogpost(post) {
    const queriedPath = path.join(__dirname, `/src/blog/posts/${post}`)
    if(fs.existsSync(queriedPath)) {
        return fs.readFileSync(path.join(queriedPath, 'post.html')).toString()
    }
}
// CATCHALL
app.get('*', function (req, res) {
    if(req.url.startsWith("/blog/")) {
        // BLOG CATCHALL
        const blogRequest = req.url.replace("/blog/", "").toLowerCase()
        return res.send(getBlogpost(blogRequest))
    }
    // 404
    console.log(`\x1b[31m${req.url} not found\x1b[0m`)
    return res.send(replaceHtml( path.join(buildDir, '404.html'), [['{URL}', req.url]] ))
});

app.listen(port, () => {
    console.log(`\x1b[36mcobalt listening on port ${port}\x1b[0m`)
})