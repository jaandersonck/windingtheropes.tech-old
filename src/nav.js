module.exports = (active) => {
    if(active) {
        active=  active.toLowerCase();
    }
    return `
    <div class="heading">
    <h1><a class="nametitle" href="/">jack anderson</a></h1>
    <div class="navbar">
        <li class="nav"><a class="navlink ${active == "blog" ? "active" : ""}" href="/blog">blog</a></li>
        <li class="nav"><a class="navlink ${active == "portfolio" ? "active" : ""}" href="/portfolio">portfolio</a></li>
        <li class="nav"><a class="navlink${active == "portfolio" ? "active" : ""}" href="/contact">contact</a></li>
    </div>
    </div>
    `
}