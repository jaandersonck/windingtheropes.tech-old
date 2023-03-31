const express = require("express")
const fs = require("fs")
const path = require("path")
const app = express()
const port = fs.readFileSync(path.join(__dirname, 'port')).toString() || 8080;
const publicPath = path.join(__dirname, 'public')
const srcPath = path.join(__dirname, 'src')
const {Blogger, BloggerConfig} = require("./blogger/index.js")

// RouteSafe converts the given path to a path with forward slashes, allowing it to be seamlessly used in an express route
const routeSafe = (path) => {
    return path.replace(/\\/g, "/");
}
// Read the provided directory and its contents
const readDir = (queryPath) => {
    const relativeQueryDir = queryPath.replace(publicPath, '')
    for(const child of fs.readdirSync(queryPath)) {
        // Format some useful path variations of the child
        const filename = child.split(".").pop()
        const fullPath = path.join(queryPath, child)
        const relativePublicPath = fullPath.replace(publicPath, '')
        const fileStat = fs.lstatSync(fullPath)
        
        if(fileStat.isDirectory()) {
            // The child is a directory, read it
            readDir(fullPath)
        }
        else {
            // The child is a file
            // If the file is an index.html, set the route to the parent directory
            if(child.toLowerCase() == 'index.html') {
                app.get(routeSafe(relativeQueryDir), (req, res) => {
                    res.sendFile(fullPath)
                })
            }
            else {
                // Otherwise, serve the file as normal, with its relative path, with and without html
                app.get(routeSafe(relativePublicPath), (req, res) => {
                    res.sendFile(fullPath)
                })
                app.get(routeSafe(path.join(relativeQueryDir, )), (req, res) => {
                    res.sendFile(fullPath)
                })
            }
            
        }
    }
}
readDir(publicPath)


const blogger = new Blogger('./blog').load()
// blogger.addPost("I made a Javascript Library", new Date(), "Jack Anderson", ["Javascript"], "<p>I made a thing.</p>")
// blogger.addPost("My minecraft server broke", new Date(), "Jack Anderson", ["Minecraft"], "<p>It broke.</p>")
// blogger.addPost("Pirating millions of movies", new Date(), "Jack Anderson", [], '"hi"').save()

const postRefs = blogger.posts.map(p => ({id: p.id, name: p.url_name}))
const tagRefs = blogger.tags.map(t => t.url_name)

for (let ref of postRefs) {
    let url = `blog/${ref.name}`
    console.log(`http://localhost:${port}/${url}`)
    app.get(`/${url}`, (req,res) => {
        return res.sendFile(path.join(srcPath, 'blogpost.html'))
    })
}
for (let ref of tagRefs) {
    let url = `blog/topics/${ref}`
    console.log(`http://localhost:${port}/${url}`)
    app.get(`/${url}`, (req,res) => {
        return res.sendFile(path.join(srcPath, 'topiclanding.html'))
    })
}

app.get('/api', (req,res) => {
    return res.send("windingtheropes.tech api version 1.0")
})
app.get('/api/blog', (req,res) => {
    const help = `
        <strong>GET /api/blog/posts/</strong>
        get an array of post ids

        <strong>GET /api/blog/tags/</strong>
        get an array of tag ids

        <strong>GET /api/blog/post/ID</strong>
        get post by id

        <strong>GET /api/blog/tag/ID</strong>
        get tag by id

    `.split("\n").join("</br>")
    return res.send(`<strong>windingtheropes.tech blog api 1.0</strong><br>${help}`)
})
app.get('/api/blog/posts', (req,res) => {
    res.contentType('application/json')
    const response = { content: blogger.posts.map(p => p.id)  }
    res.send(response)
})
app.get('/api/blog/tags', (req,res) => {
    res.contentType('application/json')
    const response = { content: blogger.tags.map(t => t.id) }
    res.send(response)
})
app.get('/api/blog/post', (req,res) => {
    const query = req.query
    res.contentType('application/json')

    const post  =(() => {
        if(query.id) return blogger.getPostById(query.id)
        else if(query.name) return blogger.getPosts({url_name: query.name})[0]
    })()
    
    if(!post) return res.sendStatus(404)
    const response = { content: post }
    res.send(response)
})
app.get('/api/blog/tag', (req,res) => {
    const query = req.query
    res.contentType('application/json')

    const tag  =(() => {
        if(query.id) return blogger.getTagById(query.id)
        else if(query.name) return blogger.getTags({url_name: query.name})[0]
    })()
    
    if(!tag) return res.sendStatus(404)
    const response = { content: tag }
    res.send(response)
})


app.get('*', (req, res) => {
    return res.send("404 page not found")
})


app.listen(port, () => {
    console.log(`cobalt running on port ${port}`)
})