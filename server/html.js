// COBALT HTML HELPERS
// 2022 JACK ANDERSON, WINDINGTHEROPES

// THESE FUNCTIONS ARE BUILT TO HELP YOU MAKE MORE DYNAMIC HTML ELEMENTS

const fs = require('fs')
const path = require("path")

module.exports.getPostElement = (title, description, file, date, author) => {
    return `
    <div class="post">
        <h3>${title}</h3>
        <p class="date noindent">${date}</p>
        <p>${description}</p>
        <a class="readnow" href="blog/${file}">read now ></a>
    </div>
    `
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
