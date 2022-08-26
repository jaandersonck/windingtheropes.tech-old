// COBALT
// 2022 CREATED BY JACK ANDERSON, WINDINGTHEROPES

const express = require('express')
const app = express()
// Libraries
const fs = require('fs')
const path = require('path')
const port = parseInt(fs.readFileSync(path.join(__dirname, 'port')).toString().trim())

const { replaceHtml } = require('../server/html')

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
    
            // Safe path is the path that will be used in the route, and relativepath is the exact path of the item relative to the public directory.
            // Safe path removes .html for cleaner routes, but relative path still needs this to serve the associated file.
            if(file.toLowerCase().endsWith("index.html")) continue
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

// LATEST BLOGPOST
const latestpost = fs.readFileSync(path.join(buildDir, 'latestpost')).toString().trim()
app.get(`/blog/latest`, (req, res) => {
    res.redirect(`/blog/${latestpost}`)
})

// STATIC FILE SERVING FROM PUBLIC DIR
serveFiles();

// NOT FOUND ROUTE
app.get('*', function (req, res) {
    console.log(`(warning) ${req.url} not found`)
    res.send(replaceHtml( path.join(publicDir, '404.html'), [['{URL}', req.url]] ))
});

app.listen(port, () => {
    console.log(`(info) windingtheropes.tech listening on port ${port}`)
})