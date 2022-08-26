const path = require('path')
const fs = require('fs')
const fse = require('fs-extra');
const blogGeneratorDir = './blog_generator'
const blogGenerator = require('./server/blog_generator/blog_generator')

const buildDir = path.join(__dirname, '..', 'build')
const publicDir = './public'
const srcDir = './src'
const blogDir = path.join(srcDir, 'blog')
const blogPostsDir = path.join(blogDir, 'posts')
const publicBuildDir = path.join(buildDir, 'public')
const blogLandingHtml = fs.readFileSync(path.join(blogDir, 'blog.html')).toString()
const {getPostElement} = require('./server/html')
const {getDateString} = require('./server/utils')
if(fs.existsSync(buildDir)) fs.rmSync(buildDir, {recursive: true, force:true})
fs.mkdirSync(buildDir)

fse.copySync(publicDir, publicBuildDir)

const tmpblogDir = path.join(buildDir, 'tmpblog')
fs.mkdirSync(tmpblogDir)
for (const file of fs.readdirSync(blogPostsDir))
{   
    const folderPath = path.join(blogPostsDir, file)
    if(fs.lstatSync(folderPath).isDirectory())
    {   
        const blogfile = (() => {
            for(const f of fs.readdirSync(folderPath))
            {
                if(f.endsWith(".post")) return f
            }
        })()
        
        if(fs.existsSync(path.join(folderPath, 'data.json')))
        {   
            const data = fs.readFileSync(path.join(folderPath, 'data.json'))
            const { timestamp } = JSON.parse(data);
            if(blogfile) {
                blogGenerator.generateBlogpostFolder(path.join(folderPath, blogfile), {ow:false, e:false, timestamp, template:path.join(__dirname, "blog_generator", "blog_template.html"), out: tmpblogDir})
            }
            else if(fs.existsSync(path.join(folderPath, 'post.html')))
            {
                    const postContent = fs.readFileSync(path.join(folderPath, 'post.html'))
                    fs.mkdirSync(path.join(tmpblogDir, file))
                    fs.writeFileSync(path.join(tmpblogDir, file, 'data.json'), data)
                    fs.writeFileSync(path.join(tmpblogDir, file, 'post.html'), postContent)
            }
        }
        else if(blogfile) {
            blogGenerator.generateBlogpostFolder(path.join(folderPath, blogfile), {ow:false, e:false, template:path.join(__dirname, "blog_generator", "blog_template.html"), out: tmpblogDir})
        }
        else {
            console.log("(error) blogfile invalid or not found")
        }
    }
    // if(!file.endsWith('.post')) continue
    // blogGenerator.generateBlogpostFolder(path.join(blogPostsDir, file), {ow:false, e:false, template:path.join(__dirname, "blog_generator", "blog_template.html"), out: tmpblogDir})
}

function loadBlog() {
    var postsList = [];
    const postPages = [];
    for (const folder of fs.readdirSync(tmpblogDir)){ 
        // latest is reserved for the latest post route, and is skipped for good measure
        if(folder == 'latest') {continue}
        const data = JSON.parse(fs.readFileSync(path.join(tmpblogDir, folder, 'data.json')));
        const postHtml = fs.readFileSync(path.join(tmpblogDir, folder, 'post.html')).toString()
        const dateString = getDateString(new Date(data.timestamp))

        postPages[folder] = postHtml

        postsList.push([data.timestamp, getPostElement(data.title, data.description, folder, dateString), folder])
        postsList.sort((a, b) => {
            return b[0] - a[0]
        });
    }

    const posts = postsList.map(post => post[1])
    const formattedBlogLandingHtml = blogLandingHtml.replace('{POSTS}', posts.join('\n'))
    const latestPost = postsList.map(post => post[2])[0].toString();

    return {posts:postPages, landing: formattedBlogLandingHtml, latestPost}
}

const blogRes = loadBlog()
fs.mkdirSync(path.join(publicBuildDir, 'blog'))
fs.writeFileSync(path.join(buildDir, 'latestpost'), blogRes.latestPost)
fs.writeFileSync(path.join(publicBuildDir, 'blog', 'index.html'), blogRes.landing)
for(const [key, value] of Object.entries(blogRes.posts))
{
    fs.writeFileSync(path.join(publicBuildDir, 'blog', `${key}.html`), value)
}

fs.rmSync(tmpblogDir, {recursive: true, force:true})