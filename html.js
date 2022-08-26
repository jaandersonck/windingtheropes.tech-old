// COBALT HTML HELPERS
// 2022 JACK ANDERSON, WINDINGTHEROPES

// THESE FUNCTIONS ARE BUILT TO HELP YOU MAKE MORE DYNAMIC HTML ELEMENTS

const fs = require('fs')
const path = require("path")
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
