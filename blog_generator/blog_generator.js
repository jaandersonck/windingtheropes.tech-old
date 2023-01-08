// .POST FILE PARSER
// A QUICK, EASY, AND INTUITIVE WAY TO GENERATE BLOGPOSTS FOR YOUR WEBSITE.
// HIGHLY CUSTOMIZABLE WITH TEMPLATES.

// COPYRIGHT 2022 JACK ANDERSON, WINDINGTHEROPES
const fs = require('fs')
const path = require('path')

function main(blogfile,  options) {
    const { ow, e, out, template, timestamp } = options
    if(ow == 'true') ow = true
    
    if(!blogfile) {console.log("(error) no blogfile provided."); return 1}

    if (fs.existsSync(path.join(__dirname, out))) { outPath = path.join(__dirname, out) }
    else if (fs.existsSync(out)) { outPath = out }
    else { console.log("(error) output path not found."); return 1 };

    let date = (() => {
        if(timestamp != undefined) return new Date(timestamp)
        else return new Date(Date.now())
    })()

    // OPEN FILES
    let pathToBlogfile;
    if (fs.existsSync(path.join(__dirname, blogfile))) { pathToBlogfile = path.join(__dirname, blogfile) }
    else if (fs.existsSync(blogfile)) { pathToBlogfile = blogfile }
    else { console.log("(error) blogfile doesn't exist."); return 1 };

    let pathToTemplate;
    if (fs.existsSync(path.join(__dirname, template))) { pathToTemplate = path.join(__dirname, template) }
    else if (fs.existsSync(template)) { pathToTemplate = template }
    else { console.log("(erorr) template doesn't exist."); return 1 };

    // READ FILES
    let blogfileContents = fs.readFileSync(pathToBlogfile).toString()
    if (!blogfileContents) { console.log("(error) blogfile is empty."); return 1 };
    const sections = blogfileContents.split('===BEGIN_DOCUMENT===')
    if (sections.length != 2) { console.log("(error) blogfile formatted incorrectly."); return 1 }
    const configLines = sections[0].split('\n')
    const blogfileLines = sections[1].split('\n');

    const config = (() => {
        let c = {};
        for (let line of configLines) {
            if (line.startsWith('TITLE=')) {
                c.title = line.substring(6).trim()
                continue
            }
            else if (line.startsWith('DESCRIPTION=')) {
                c.description = line.substring(12).trim()
                continue
            }
            else if (line.startsWith('TAGLINE=')) {
                c.tagline = line.substring(8).trim()
                continue
            }
            else if (line.startsWith('CATEGORY=')) {
                c.category = line.substring(9).trim()
                continue
            }
        }
        return c;
    })()
    let edit = false;
    if (!config.title || !config.description || !config.tagline) {console.log("(error) missing a config in the blogfile."); return 1;}
    let folderPath = path.join(out, config.title.split(' ').join('_').toLowerCase()).trim()
    let route = config.title.split(' ').join('_').toLowerCase()
    if(fs.existsSync(folderPath) && ow === false && edit == true) {
        console.log("(info) folder already exists, continuing as edit.")
        if(!fs.existsSync(path.join(folderPath, 'post.html')) || !fs.existsSync(path.join(folderPath, 'data.json'))) {console.log("(error) folder is not a valid blog post."); return 1}
        let existingDate = JSON.parse(fs.readFileSync(path.join(folderPath, 'data.json')).toString()).timestamp
        if(!existingDate) {console.log("(error) original timestamp not found."); return 1}
        date = new Date(existingDate)
        edit = true;
        config.edited = new Date(Date.now()).getTime()
        console.log("(info) edit recorded.")
    }
    else if(fs.existsSync(folderPath) && ow == true) {
        console.log("(info) folder already exists, overwriting.")
        fs.rmSync(folderPath, {recursive: true, force: true})
    }
    else if(fs.existsSync(folderPath) && ow == false && edit == false) {
        console.log("(info) folder already exists, not touching it.")
        return 0;
    }

    let templateContents = fs.readFileSync(pathToTemplate).toString()
    let templateHtml = templateContents;

    var bodyHtml = []

    function getTimeString(d) {
        let hours = d.getHours()
        let minutes = d.getMinutes()
        let pm = false;
        if (hours > 12) hours = hours - 12; pm = true;
        if (minutes < 10) minutes = '0' + minutes;
        return `${hours}:${minutes} ${pm ? 'PM' : 'AM'}`
    }
    function getDateString(d) {
        let months = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December'
        ]

        const DATE = d.toISOString().split('T')[0].split('-');

        const month = DATE[1] // returns the actual month number, not the index
        const day = DATE[2]
        const year = DATE[0]

        // since this is the actual month number and not the index we need to subtract 1 to make it the index (since there's no month 0)
        return `${months[parseInt(month) - 1]} ${day}, ${year}`

    }
    templateHtml = templateHtml.replaceAll("{TITLE}", config.title.trim())
        .replace("{TAGLINE}", config.tagline.trim())
        .replace("{DATE}", getDateString(date))
        .replace("{TIME}", getTimeString(date))
        .replace("{DESCRIPTION}", config.description.trim())
        .replace("{ROUTE}", route)

    // BEGIN LINE PARSER
    blogfileLines.shift()
    for (let line of blogfileLines) {
        line = line.trim()
        // linebreak methods
        line.replace('\\', '</br>')
        line.replace('\\n', '</br>')

        if (line === '') {
            bodyHtml.push('<br>')
        }
        else if (line.startsWith('//')) {
            // COMMENT
            continue;
        }
        else if (line.startsWith('#'))
        {
            // MARKDOWN-LIKE TITLES
            const tags = line.split(' ')[0]
            const text = line.split(' ')
            text.shift()
            const numberOfTags = (() =>
            {
                let i = 0;
                for(const char of tags)
                {
                    if(char != "#") return 0
                    else i++;
                }
                return i
            })()
            if(numberOfTags === 0 || numberOfTags > 4) continue
    
            bodyHtml.push(`<h${numberOfTags}>${text.join(' ')}</h${numberOfTags}>`)
            
        }
        else if (line.startsWith('!')) {
            // RAW HTML ESCAPE
            const rawLine = line.substring(1).trim()
            bodyHtml.push(rawLine)
        }
        else {
            bodyHtml.push(`<p>${line}</p>`)
        }
    }

    config.timestamp = date.getTime();
    if(!edit){
        fs.mkdirSync(folderPath);
    }
    const postHtml = templateHtml.replace("{BODY}", bodyHtml.join('\n'))
    const dataJson = JSON.stringify(config, null, 2)

    if(options.returnhtml && options.returndata) return {html: postHtml, data: dataJson}
    else if(options.returnhtml) return postHtml
    else if(options.returndata) return dataJson
    else {
        fs.writeFileSync(path.join(folderPath, 'post.html'), postHtml)
        fs.writeFileSync(path.join(folderPath, 'data.json'), dataJson)
    }

    return 0;
}

function parseOptions() {
    const args = (() => {
        let a = []
        for(let i in process.argv) 
        {
            if(i > 1) {
                a.push(process.argv[i])
            }
        }
        return a
    })()
    
    var options = {
        out: path.join('..', 'src', 'blog', 'posts'),
        // out: path.join('src', 'blog', 'posts'),
        template: path.join(__dirname, 'blog_template.html'),
        ow: false,
        edit: true
    }
    for (let arg of args) {
        arg = arg.toLowerCase()
        if(arg.startsWith("--")) {
            arg = arg.replace("--", "")
            const kv = arg.split("=")
            if(kv.length != 2) continue
            switch(kv[0]) {
                case 'out':
                    options.out = kv[1]
                    break;
                case 'template':
                    options.template = kv[1]
                    break;
                default: 
                    continue;
                    break;
            }
        }
        else if(arg.startsWith("-"))
        {
            arg = arg.replace("-", "")
            for(const char of arg) {
                switch(char) {
                    case 'o':
                        options.ow = true
                        break;
                    case 'e':
                        options.edit = true
                        break;
                    default: 
                        continue;
                    break;
                }
            }
        }
        
    }
    return options
}
if(process.argv.length > 2)
{
    console.log(`Program finished with exit code ${main(process.argv[2], parseOptions())}`)
}

module.exports.generateBlogpostFolder = (blogfile, options) => {
    return main(blogfile, options)
}

module.exports.generateBlogpost = (blogfile, options) => {
    return main(blogfile, options)
}