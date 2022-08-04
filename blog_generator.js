// PROGRAM blogfile outdir
const fs = require('fs')
const path = require('path')

const tmp = 'blog_template.html'
const out = path.join(__dirname, 'public', 'blog', 'posts')
function main(blogfile) {
    let outPath;
    if (fs.existsSync(path.join(__dirname, out))) { outPath = path.join(__dirname, out) }
    else if (fs.existsSync(out)) { outPath = out }
    else { console.log("out path not found"); return 1};

    let date = new Date(Date.now())

    // OPEN FILES
    let pathToBlogfile;
    if (fs.existsSync(path.join(__dirname, blogfile))) { pathToBlogfile = path.join(__dirname, blogfile) }
    else if (fs.existsSync(blogfile)) { pathToBlogfile = blogfile }
    else { console.log("blogfile doesnt exist"); return 1};

    let pathToTemplate;
    if (fs.existsSync(path.join(__dirname, tmp))) { pathToTemplate = path.join(__dirname, tmp) }
    else if (fs.existsSync(tmp)) { pathToTemplate = tmp }
    else { console.log("path to template"); return 1};

    // READ FILES
    let blogfileContents = fs.readFileSync(pathToBlogfile).toString()
    if (!blogfileContents) {console.log("blogfile has no content"); return 1};
    const sections = blogfileContents.split('===BEGIN_DOCUMENT===')
    if (sections.length < 2) {console.log("not 2 sections"); return 1}
    const configLines = sections[0].split('\n')
    const blogfileLines = sections[1].split('\n');

    const config = (() => {
        let c = {};
        for (let line of configLines)
        {
            if(line.startsWith('TITLE='))
            {
                c.title = line.substring(6)
                continue
            }
            else if(line.startsWith('DESCRIPTION='))
            {
                c.description = line.substring(12)
                continue
            }
            else if(line.startsWith('TAGLINE='))
            {
                c.tagline = line.substring(8)
                continue
            }
        }
        return c;
    })()
    if (!config.title || !config.description || !config.tagline) return 1;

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
        const month = d.getMonth()
        const day = d.getDay()
        const year = d.getYear() + 1900

        return `${months[month]} ${day}, ${year}`
    }
    templateHtml = templateHtml.replaceAll("{TITLE}", config.title)
        .replace("{TAGLINE}", config.tagline)
        .replace("{DATE}", getDateString(date))
        .replace("{TIME}", getTimeString(date))

    // BEGIN LINE PARSER
    for (let line of blogfileLines) {
        if (line === '') {
            bodyHtml.push('<br>')
        }
        else {
            bodyHtml.push(`<p>${line}</p>`)
        }
    }

    config.timestamp = date.getTime();
    let folderPath = path.join(out, config.title.split(' ').join('_').toLowerCase())
    fs.mkdirSync(`${folderPath}`);
    fs.writeFileSync(path.join(folderPath, 'post.html'), templateHtml.replace("{BODY}", bodyHtml.join('\n')))
    fs.writeFileSync(path.join(folderPath, 'data.json'), JSON.stringify(config, null, 2))

    return 0;
}

console.log(`Program finished with exit code ${main(process.argv[2])}`)
