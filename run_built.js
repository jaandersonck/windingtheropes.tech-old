// COBALT
// 2022 CREATED BY JACK ANDERSON, WINDINGTHEROPES

const express = require('express')
const app = express()
// Libraries
const fs = require('fs')
const path = require('path')
const port = parseInt(fs.readFileSync(path.join(__dirname, 'port')).toString().trim())

const { replaceHtml } = require('./html')

const buildDir = path.join(__dirname, 'build')
const publicDir = path.join(__dirname, 'build', 'public')

function serveFiles()
{   
    function readDir(dir) {
        let dirFiles = fs.readdirSync(dir)
        let safePath = dir.replace(`${publicDir}`, '')
        for (let file of dirFiles) {
            let relativePath = path.join(safePath, file).replace(/\\/g, '/')
            if (fs.lstatSync(path.join(dir, file)).isDirectory()) {
                // if the folder contains an index.html, make it the route root
                if(fs.existsSync(path.join(dir, file, 'index.html')))
                {
                    app.get(`/${file}`, (req, res) => {
                        res.sendFile(`${publicDir}/${path.join(relativePath, 'index.html')}`)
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
                res.sendFile(`${publicDir}/${relativePath}`)
            })
        }
    }
    readDir(publicDir);
}

// ROOT
app.get(`/`, (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'))
})

// LATEST BLOGPOST
const latestpost = fs.readFileSync(path.join(buildDir, 'latestpost')).toString().trim()
app.get(`/blog/latest`, (req, res) => {
    res.redirect(`/blog/${latestpost}`)
})

// STATIC FILE SERVING FROM PUBLIC DIR
serveFiles();

// 404
app.get('*', function (req, res) {
    console.log(`\x1b[31m[Error] ${req.url} not found\x1b[0m`)
    res.send(replaceHtml( path.join(publicDir, '404.html'), [['{URL}', req.url]] ))
});

app.listen(port, () => {
    console.log(`\x1b[36m[Info] windingtheropes.tech listening on port ${port}\x1b[0m`)
})