// COBALT HTML HELPERS
// 2022 JACK ANDERSON, WINDINGTHEROPES

// THESE FUNCTIONS ARE BUILT TO HELP YOU MAKE MORE DYNAMIC HTML ELEMENTS

const fs = require('fs')
const path = require("path")
const { isKeyObject } = require('util/types')
const {filterComments} = require("./utils")
module.exports.getPostElement = (title, description, file, date, category) => {
    return filterComments(`
    <div class="post">
        <h3>${title}</h3>

        // since css sucks this barely works but i thought i'd keep it here anyways
        // <div class="post-info">
        // <span style="font-size: 1.17em; font-weight:bold; width: 50%;">${title}</span>
        // ${category ? `<span class="category noindent">${category}</span>` : ''}
        // </div>

        <span class="date noindent">${date}</span>
        <p>${description}</p>
        <a class="readnow" href="blog/${file}">read now ></a>
    </div>
    `)
}

module.exports.replaceHtml = (path, keys) => {
    // path is path to html file
    // keys is an array of arrays with key, value
    // [["TITLE", DYNAMIC HTML GOES HERE]]
    
    let fileHtml = fs.readFileSync(path).toString()
    for(const item of keys) {
        const key = item[0]
        const value = item[1]

        fileHtml = fileHtml.replace(key, value)
    }

    return fileHtml
}

// takes an input path and returns the html inside
module.exports.loadfile = (path) => {
    if(fs.existsSync(path) && path.endsWith('.html'))
    {
        return fs.readFileSync(path).toString().trim()
    }
    else {
        if(fs.existsSync(`${path}.html`)) return fs.readFileSync(`${path}.html`).toString().trim()
    }
    return null
} 
// const component1 = importhtml("component1")

// experimental variable passing into html
module.exports.parse = (html, vars={}) => {
    for (const [variable, value] of Object.entries(vars))
    {   
        if(html.includes(`{${variable}}`)) html = html.replace(`{${variable}}`, value)
        else if(html.includes(`{${variable.toUpperCase()}}`)) html = html.replace(`{${variable.toUpperCase()}}`, value)
        else {
            continue
        }
    }

    // var regex = /\{[^}]*\}/g
    // const matches = [...html.matchAll(regex)]
    // for (const m of matches) {
    //     const match = m[0]
    //     const query = match.substring(1).slice(0, -1)
    //     html = html.replace(match, eval(query))
    // }

    return html
}