import React from 'react'
import GeneralPage from '../components/templates/general'

function Portfolio() {
    return (
        <GeneralPage active="portfolio">
        <h1>portfolio</h1>
        <p class="tagline noindent">A collection of my hobby work.</p> 
        <br/>
        <p class="noindent">Lots of the projects mentioned here are available on my GitHub, <a href="https://github.com/windingtheropes">@windingtheropes</a>.</p>
        <br/>
        <div class="portfolio">
            <div class="project">
                <h2>devbot</h2>
                <a href="https://github.com/windingtheropes/devbot">@windingtheropes/devbot</a>
                <p>devbot is my biggest project and best learning experience, a Discord bot. As an active Discord user and a developer, I'm always looking for ways to make my experience with an app more tailored and powerful. devbot has various unique and specific features I thought could serve useful in certain situations. Though discontinued now, this was my real entry into nodejs development and a big part of my learning of it along the way. Nearing the end I also learned how to dockerize a nodejs application, as well as using simple functionality of docker-compose. </p>
                <h4>skills learned:</h4>
                <li>nodejs</li>
                <li>discord.js</li>
                <li>docker</li>
                <li>mkdocs</li>
                <li>git</li>
            </div>
            <div class="project">
                <h2>instant chat</h2>
                <a href="https://github.com/windingtheropes/instant-chat">@windingtheropes/instant-chat</a>
                <p>Instant chat is my first real experience with client-server programming, and my first time using socket.io. I managed to get it up and running on a vps for a short period of time, and plan to keep adding onto it, or create similar projects with this newfound knowledge. </p>
                <h4>skills learned:</h4>
                <li>basic client/server architecture and rules-of-thumb</li>
                <li>socket.io</li>
            </div>
            <div class="project">
                <h2>bytimals [cancelled]</h2>
                <p>Bytimals was intended to be an open world RPG in the style of Disney's Club Penguin, only reaching early development stages before it was cancelled. In the time it was under develpoment, I learned REST API development with express.js, authentication server architecture and JWT. This also was my introduction to working with socket.io for more realtime communication features.</p>
                <h4>skills learned:</h4>
                <li>socket.io</li>
                <li>express.js</li>
                <li>jwt</li>
                <li>authentication server architecture</li>
            </div>
            <div class="project">
                <h2>keeb</h2>
                <a href="https://github.com/windingtheropes/keeb">@windingtheropes/keeb</a>
                <p class="indent">Keeb is my grand introduction to programming in Rust, a language that I've been learning since early this year. It is a project I started after I built my GMMK Pro, which supports QMK firmware. The goal of keeb is to allow for an easier way to map keys and make advanced macros with the power of QMK. I wrote a custom QMK firmware which transmits raw HID data to the host, where Keeb, written in rust, reads these messages. The key feature to note is that though keypresses are routed through the pc, they're routed back to QMK, so every keypress is sent purely from hardware. </p>
                <h4>skills learned:</h4>
                <li>Simple C syntax (for QMK firmware)</li>
                <li>Rust syntax and problem solving</li>
                <li>HID</li>
                <h4>additional notes:</h4>
                <p>I wrote a case-study on some of my challenges in creating keeb, notably in working with Rust to make powerful keymappings developer friendly. You can read it <a href="https://neon.windingtheropes.tech/keeb_case_study_keymaps.pdf">here</a>.</p>
            </div>
        </div>
        </GeneralPage>
    );
}

export default Portfolio;