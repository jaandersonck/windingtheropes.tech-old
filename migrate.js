blogger.posts.addPost(new Post("Windows Wiped my Files Away", new Date(1673140498723), "Jack Anderson", [], `<p>Today's article is going to be a little bit different in an attempt to broaden the horizons of this 'journal', and just because I wanted to talk about this. As well, keep in mind that my conclusion is a hypothesis based on information I was able to gather, but is not necesarily exactly what happened. This is simply a short story about a mysterious case of missing files on my machine.</p>
<p>Windows has a way of keeping me in its ecosystem. No matter how many times I've tried to leave, there's something keeping me there, be it games or some specialized software. I've had a Raspberry Pi for 4 years now, allowing me to gain lots of Linux experience in the command line, bleeding over to installing Linux on other computers for, at that time, the performance benefit and the thrill of brand new software experiences. Expanding the frontiers from Windows to another operating system for the first time is quite interesting.</p>
<p>Later on as I became more interested in software development, sysadminning, servers and networking, Linux became even more enticing, with the wide customization possibilities, the deep industry support and adoption, and at its core, being open source. Many times in the past few years I've tried to transition to Linux, but I've never been able to actually delete my Windows partitions, because there's always something I need from Windows.</p>
<p>My reasoning, backed up by a lot of information on the internet is, when I need it I'll have it. But how often do I need it? I've got the Adobe suite, which to my current knowledge, can be run in a virtual machine. But I'd need to passthrough my GPU to edit in Premiere, and it's an NVIDIA GPU. They don't always play too well with Linux. Take gaming as another example, some steam games can run through Steam's compatibility layer, others won't, and some refuse. And then there's games off of Steam. If they don't work, it's not like I can just virtualize a Windows machine, for 1. The GPU passthrough, and 2. Games banning play on Virtual Machines. It's a never ending circle. To be honest, I don't play a ton of games that don't support Linux, but also when comes an opportunity to play a game, I'd like to be able to. This was a very long intro, point being Windows has my trapped in a corner at the moment.</p>
<h2>Hyper-V is my Server Hypervisor, for reasons</h2>
<p>I like virtual machines and servers, as stated earlier. I've written a Discord bot, and I like to play around with new operating systems. I also happen to own Windows 10/11 Pro, and Hyper-V Manager is really my only viable use for it. Hyper-V has some issues of its own, lots of which seemed to have no clear path to a solution, until suddenly becoming solved. This is in addition to little troubleshooting support being available for open source projects and software used often in homelabs, because Hyper-V is not used itself very often in homelabs. I'd use Proxmox, but I have no intent to get a dedicated homelab system, and for many reasons I will not be installing it on my main computer. Safe to say Hyper-V, like it or not, is my only virtualization host to get the most of all the resources on my system, as well as still holding the virtualization server experience and feature set.</p>
<h2>A wild use case spotted in the wild!</h2>
<p>When it came time that me and some friends were interested in starting a Minecraft Java Edition survival multiplayer server, I jumped on the opportunity to play around with some new features like ssh tunneling, and of course, a real virtualization opportunity for my pretty stale Hyper-V management interface. On the topic of SSH tunneling, I was extremely excited to find out how easy it was to tunnel the Minecraft Server data to a VPS, greatly increasing my security at home, in not having to expose any ports on my router, as well as maintaining tolerable network latency for everyone. The issue was, that I had to leave my computer on in order for the server to stay online, but yes, that's how a server works, and I had no issue with that, except I had to train myself not to habitually go to the start menu at the end of a session of using my computer, and just turning off the monitors instead.</p>
<p>A few times in the past week I'd received various Windows Update messages, all of which I just dismissed and went on with my day. This reminded me that Linux is way less invasive when it comes to updates, and due to the modular structure of the OS, many pieces can be upgraded without a restart. I didn't think too much about this though.</p>
<p>Days went on, Minecraft progressed, got some complaints about performance, to which I replied explaining it's more than likely just an issue of my Internet Service Provider, something I unfortunately cannot fix. I gave the server adequate RAM, even wrote some bash scripts to ensure my SSH tunnel would stay running, and later a very similar script to make sure the Minecraft server itself would restart in the case that it had crashed, which had become a slight issue for still mostly unexplained reasons, keeping in mind though, the virtual machine itself never crashed, only the Minecraft executable.</p>
<p>The week went on, bringing us to this morning (January 7), when the server was inaccessible. I wasn't home when notified, so I just expected to get home and have to restart the server jar. Simple enough, although somehow I didn't think about the fact that my script to keep the server online showed to work when I'd tested it. I also hadn't been to my computer since yesterday evening (January 6).</p>
<p>To my surprise in getting home, the virtual machine was in Saved state, which confused me, because I'd disabled checkpoints, and hadn't shut down my computer for a few days. In trying to start the virtual machine again, I got various errors pertaining to a missing Virtual Hard Disks. This started getting unnerving, as that would mean all the progress was lost. The investigation to find out what had happened had begun.</p>
<p>I started by checking the virtual machine settings, making sure it was looking for the right Virtual Hard Disks. It seemed to be, but in pressing Browse, the C:/ProgramData/Microsoft/Windows/Virtual Hard Disks folder was empty. This became more worrying, meaning the Virtual Hard Disk was more than likely completely lost, and I had absolutely no idea as to why. Just for good measure, I checked the Recycle Bin and found nothing.</p>
<p>Scanning the Hyper-V Manager list and different virtual machine statuses, I was confused to find out that my Devbot virtual machine was running fine. This lead me to beleive that Hyper V was possibly searching the wrong folder, but after a quick search I came to conclusion that creating a virtual machine through Quick Create and New must have different default Virtual Hard Disk locations. After switching through disks in the C:/Users/Public/Documents/Hyper-V/Virtual Hard Disks folder anyways, none of them contained the lost files. By this time, I'd accepted the unfortunate truth that the files were lost, but I still wanted to find out why, so I headed to Event Viewer.</p>
<p>At first glance, all was fine in the System tab, with some typical Errors and Warnings which I checked and had no relation to the events, due to the process names and descriptions. After skimming a few categories, there were thousands of Information tagged logs, which I did not check. The path to a conclusion was getting harder and harder to see. As a next step, I asked some server memebers the last time they'd logged on, which was no later than 11:40pm. I then sorted the System logs by date and scrolled to to the bottom, where the earliest messages would be. Confusingly, the first log was at 3:32 AM this morning, which did not make sense to me at first, then I had my theory, and a frustrating one at that. A quick check of the log Source was enough: The first log of the day was a Kernel-Boot log. And more that followed, then some other startup logs which I started to check for confirmation. My computer had rebooted without my input, and there could be only one answer: Windows Update. The one bane of my computer's existance as a server, the reason I refused to accept my always-on machine as a viable server solution.</p>
<p>I'd received more than one update confirmation notice in the past week, all of which I likely pressed Maybe Later to dismiss. But over time, Windows gets more forceful, until the one option becomes to update out of active hours. The only option to dismiss the dialog. I confirmed in Windows Update settings that my active hours are from 7:00am to 1:00am, so this was an easy confirmation. A quick check of Task Manager further confirms this, with my CPU uptime at 13:57 hours at the time of writing (5:31 PM). The only thing left to diagnose was the reasoning to the missing files, and there are many possibilities, but my best guess is Windows failed to properly save the machine states, the Hard Disks became corrupted, and were deleted upon rebooting. Even if that wasn't an accurate assumption, all that's left is to say I run Windows Insider Builds. That's enough to explain any weird behaviour even if the above isn't fully accurate. Some would go as far as to blame it on Windows as a whole, I'll give them the benefit of the doubt.</p>
<p>In conclusion, Windows is frustrating. Windows Update only lived up to the criticism this time, and I learned of some real downsides to running my computer as a virtual machine host. This also might finally convince me that making backups is a good idea, because embarassingly enough, I can't say this is the first occurance during which I've lost—and failed to recover—some fairly important data.</p>
<br>` , "What did Windows do this time? I'm accusing it of deleting my Virtual Machine files."))
blogger.posts.addPost(new Post("Re-React", new Date(1661442738885), "Jack Anderson", [], `<p>A while ago I said that I would be redesigning this website soon with React, the dynamic web framework. I got as far as moving most of the site, then approached the blog, where I realized that React is build for single page apps. And surely I could have worked around that, and not knowing React at all contributes to me thinking doing certain things would be more complicated than others. But in the end, it came down to the fact that windingtheropes.tech is not a server oriented website, or even very dynamic at that. I can do all the rendering server side then send it to the client and get the performance of a [basically] completely static website. Plus I wrote lots of code that caters to exactly what I need.</p>
<p>That was a cool paragraph, but it must be unpacked.</p>
<h3>judge a book by its cover</h3>
<p class="tagline noindent">and its first few pages</p>
<p>The point of all of this is to say that I'm going back on my decision of moving this site to be dynamic, for a few reasons.</p>
<h4>1. this is not a dynamic website</h4>
<p>Let's be real: windingtheropes.tech is not a dynamic website, everything is static. Everything that could be called dynamic can be generated server side, and like mentioned earlier, I can reap the benefits of a more performant static website.</p>
<h4>2. react is for single page apps</h4>
<p>I know, there are tons of ways to make multi-page apps with React, and BrowserRouter was one of the features I used. After some finnicky stuff, I used HashRouter, which would append # to the root of every url. That could also be fixed, inside my Nginx server with what looked like a simple solution. But in the end, my website is not a single page app, and isn't very <strong>react</strong>ive. They just go together, and my website has neither.</p>
<h4>3. came running back to express</h4>
<p>Of course, I had to use Express to serve this project, so I looked into serving React with express, which in itself isn't very hard, if you get past the router 'problems'.  Next with this was finding tutorials on meta tags, which involved injecting html from express into the built React website. This didn't scare me off, but as I read more, I realized a lot of this is what I'm already doing, or could easily add onto my current code. React is just nice looking boilerplate with a small performance hit. I can make my own solution.</p>
<h3>call it what you want, I call it a solution</h3>
<p>I don't need all the features of React, and I already have a few hundred lines of code powering my blog and the rest of the website exactly how I'd like it to be. I can manage formatting/rendering html in custom code, and really, anything can be done in React can be done in javascript, and more tailored at that.</p>
<p>I'm not creating a web-framework or the next React, but I'd rather take this as more of a learning experience, a bit of a challenge, and this comes with a head start, and the really nice Express framework behind every part.</p>
<h3></h3>
<p>In similar terms, I've decided to give my little 'website engine' a name, Cobalt. Maybe it will come to GitHub at a later time.</p>`, "To be or not to be [a react website]."))
blogger.posts.addPost(new Post("I made a file format", new Date(1659720735480), "Jack Anderson", [], `<p>Let me just start by saying I acknowledge that everything I do in coding is a learning experience, because I come out of it with more knowledge. That's just how everything works. Still, it's funny that I only realize how much better thing x could be done <strong>after</strong> I finish the feature, or get quite close. This happened yet again with my blogpost generator, which, ironically and for better or for worse, was used to format and create this blogpost.</p>
<p>I will say one thing, it is surely much easier than writing a blogpost in HTML, and at this point that's enough for me to say it's a good utility.</p>
<h3>ingress</h3>
<p>I couldn't just title this entrée again!</p>
<p>Yesterday in around 3 hours I managed to create blog_generator.js, a command line utility that generates html files from a single text file, given a template file, and an output directory, where it will dump an autogenerated data.json file and the corresponding post.html.</p>
<p>Now, don't get me wrong, HTML isn't hard, but it's annoying. Linebreaks are annoying, the formatting is annoying. To write a blogpost directly in HTML feels weird because pressing enter won't affect anything in a paragraph element.</p>
<p>Using text files, which I know track line breaks, this was a no-brainer to me. I could simply split the file into an array of lines, put every line into a paragraph element, empty lines will add html linebreak elements, and just enable word wrapping on the text file.</p>
<p>I used the same strategy as the autogenerated blog landing page, where the template has the text {BODY} inside the body element which is later replaced with the generated html. Conveniently to how HTML works and how this was made, I can insert HTML tags at will, like <strong>this</strong>, which requires no extra code in the post generator, and little extra effort in the actual creation of the post.</p>
<p>Like any *cool* file format, this one needed comments, so I just escape lines starting with // alltogether.</p>
<p>And for title elements and others, I've added the ! escape, which pushes the exact contents of the line directly into html, not wrapped in paragraph elements, so that the resulting HTML file is less cluttered with empty elements. This wasn't my idea, it was my friend's, same guy who helped me with css and formatting my first few blogposts. Greatly appreciated.</p>
<p>Finally, I already acknowledge where this blog generator has room to improve, such as possible inline escapes, since I cannot write raw html tags in here for plaintext without messing with the actual behaviour of the page.</p>
<h3>this isn't the last change</h3>
<p>This also isn't the last change to how the blog works entirely. Even though statically autogenerated HTML is a good start for the blog, it can still be improved with one, more dynamic HTML file that fetches post contents from a database. That essentially shouldn't be too hard to implement with the current tools, but still is a ways off from now. Do expect it sometime in the future though.</p>
<p>If you're interested in this custom file format, you can take a look at the file for this post at <a href="https://neon.windingtheropes.tech/blogpost-example.post">neon.windingtheropes.tech/blogpost-example.post</a>.</p>
<h3>postscriptum</h3>
<p>Another quiet blog change I made is <a href="https://windingtheropes.tech/blog/latest">/blog/latest</a>. This link will always bring you to the latest blogpost on my website, a feature I thought would be cool to implement, as it's currently sitting in my Discord profile description. Now you can always be up to date, assuming you follow the link at exactly the right time.</p>`, "What steps I took to make a file format for my blog, and how it's also gonna say goodbye soon."))
blogger.posts.addPost(new Post("I guess I forgot what OOP was", new Date(1659530820000), "Jack Anderson", [], `<h3>we've got prefaces now</h3>
<p>
    I guess I'll just preface this by saying AI is not sentient. It never will be. 
    That said, that doesn't mean AI can't have a sense of humour.
    But that's not even what it is. GitHub Copilot is a technical feat (really), but it also takes code from across the internet, which I assume checks comments as well, or maybe it's trained with some other language datasets.
    I'm getting too far off topic now, my point is, the tagline "I forgot to remember" was suggested by GitHub Copilot. Take that how you will. I think it's funny.
    I'm usually pun-filled myself, but this time the title wasn't my idea, it was my friend's.
</p>
<p>
    <h3>entrée</h3>
</p>
<p>
    It's like we're at a 4 Michelin star restaurant; where's the main course?
    <br>
    <br>
<p>
    This is no 4 star restaurant.
    <br>
    <br>
</p>
<p>
    Keeb, which is on its way to becoming my biggest and most advanced project yet, while being written in a low-level language that I'm still learning, it's a mess. 
    I'd love to say that after writing some code, compiling it, the program will work and I can get onto the next feature, but that's not how it works, which makes logical sense, but that still doesn't mean it can't be frustrating.
    Now I'll start by accepting the generally obvious: many (not all) of these issues I'm having are because I'm using Rust. I could have done this in Node.js in likely a fraction of a time. But would that have been fun? Educational? 
    <br>
    <br>
</p>
<p>
    Given the option between easy, lazy, and low-performing, and difficult, concious and efficient, it's obvious which one I would choose. The easy one. Article's over. Goodbye.
    <br>
    <br>
</p>
<p>
    Disclaimer: it's not, and that's not true.
    <br>
    <br>
</p>
<p>
    Because the fact of the matter is that keeb <strong>is</strong> written in Rust. 
    When I originally wrote keeb, a lot of the code was written literally just to get it working. I knew my goal, and it was to have a customizable, easily expandable per-device codebase structure, like that of QMK already.
    Manufacturers, creators and enthusiasts alike would be able to contribute to all areas of keeb; core, firmware, compatibility and custom functionality.
    <br>
    <br>
</p>
<p>
    With all the functional versions of keeb created, none of them had that level of modularity.
    The closest I'd gotten was adding a library for the Gmmk Pro, containing Led Mappings, a default keymap, and related helpers. This was a step in the right direction, but everything using these library resources was hard coded in keeb's core.
    After writing the layer functionality, it started to become obvious that this core functionality would need to be rewritten, which would be a pain, plus it was getting hard to follow.
    Then I had a conversation, which sparked the topic that none of my code was Object Oriented. To which I said, I haven't reached that part of the book yet.
    <br>
    <br>
</p>
<p>
    Well, to be fair, not everything I've done in keeb was included in chapters 1-10, including closures, advanced generics, etc. So I went to read chapter 17 of the Rust book, Object Orieted Aspects of Rust.
    That sure did help. Today, at around 5:00pm, I started a refactor of keeb, to make it Object Oriented, which in turn, without a doubt, would help me write code that was easier to understand, and way more organized.
    <br>
    <br>
</p>
<p>
    I got as far as 8:30, and after fixing all the error messages, all but one remained: I cannot apply an external trait to an external struct. At the time of writing the code, I didn't even think about the fact that you cannot import impl blocks.
    <br>
    <br>
</p>
<p>
    This came from a long time of determining which structure to use, and which would work. After testing out a more realistic one, I was limited by how Rust's generics work. The planned structure was a Keyboard struct, containing hardware specific information, and triggers. Then a Manager struct allows an end user (developer) to only instansiate a new Keyboard, and get right to coding custom functionality on keypress.
    <br>
    <br>
</p>
<p>
    The main issue here is that I want to eliminate as much boilerplate code as I can, as well as keeping everything to follow a pattern. The issue is, in order to use a struct that implements a trait, both traits must implement the same functions, otherwise there would be an erorr, and those don't exist in Rust.
    <br>
    <br>
</p>
<p>
    At this point, I've been writing this blog post long enough to forget all the little details, all I know is that I must come up with a better way of sharing structs betwen keyboards that could implement different methods, while making each step of the way have as little boilerplate as possible.
    <br>
    <br>
</p>
<p>
    If you're interested in the minute details, you can check out the keeb github repository at the bottom of this page. Note that the refactor I'm mentioning is on a different branch, oop-refactor. Expect another branch in the coming days/weeks, whenever my mind is refreshed enough.
    <br>
    <br>
</p>
<p>
    Something my mind is already refreshed about: our sponsor. 
    <br>
    <br>
</p>
<p>
    I'm just kidding.
</p>
<br>
<a href="https://github.com/windingtheropes/keeb">keeb on github. visit at your own risk ;)</a>`, "The latest in the rollercoaster that is keeb: forgetting to organize the codebase at all."))
blogger.posts.addPost(new Post("Casual Code Contemplation", new Date(1666553388139), "Jack Anderson", [], `<p>It's been a moment since my last post, and I haven't had much time to code recently. In addition, I've mostly not been motivated to code anything, as most of my projects have grown really stale, all typically due to a technical roadblock, or "coder's block". Every time I think about coding now, I think about Keeb, and how most of it was a grand success, but it's sad how there's tons of issues with it. Basically, every time I think I'm fixing something, I'm not, and something else is getting worse. Though it seems good right now, I've already discovered issues arising from my current fixes.</p>
<p>The main issue is that I'm making this project as if people are using it. People aren't. I could make this specific to my keyboard and seriously have no issues ever. Also, I don't even have a second QMK keyboard to test it with. It's become a weird obsession though, if I'm going to make Keeb, it's going to be modular. It's going to be compatible with multiple keyboards. And man, this is not easy to implement. I want to finish Keeb. I want to learn Rust. I'm learning Rust, learning to make robust code and static typing hurts. I could switch to JavaScript, I could switch to Python. But no. Keeb is a Rust project. I've learned some Object Oriented Programming in Rust, a good outcome of this project. It's very easy to burn out working on Keeb. That's why there have been 4 month development gaps. I could drop this project for another, but I would actually use it in the case that it was completed, so this motivates me to continue.</p>
<p>I could make a working solution for myself in much less time, but I just can't seem to convince myself of that being fine. Keeb as a project is pushing me to be a better programmer, really. There's so much problem solving involved. In Rust there's no being lazy, and Rust has its gimmicks, which I have to work around. No matter if Keeb is ever completed, I continue to develop more skills, digging deep into the Rust language to find solutions.</p>
<p>I see Keeb as more of an exercise than a hobby. For better, or for worse. Every once in a while I open the codebase just to be challenged again, finding solutions. Speaking of, there have been some solutions in Keeb, including some working builds. Though these fixes did not satisfy my original plan for Keeb, they're seen as accomplishments. I will say, I don't think I expected this of Keeb when I started it, but it's pretty much single handedly the reason why I'm continuously learning Rust, the first language I challenged myself to learn top to bottom. I'm halway through the book, and haven't touched it in a while, but I've been doing lots of hands-on learning with Keeb, which is often arguably better.</p>
<h2>END OF SALE</h2>
<p><p class="tagline noindent">i've closed the cash register.</p></p>
<br>
<p><p class="noindent">If you want to check out Keeb, it's on my GitHub at <a href="https://github.com/windingtheropes/keeb">https://github.com/windingtheropes/keeb</a>.</p></p>
<br>
<p><p class="noindent">If you <strong>really</strong> want, you can read my weird thought process through some of my challenges on Keeb <a href="https://jackanderson.notion.site/keeb-notes-00146d5baceb4d67a843be06ea0cc00d">here</a>.</p></p>
<br>
<p><p class="noindent">To support my bad jokes, please consider directing someone to <a href="https://blog.windingtheropes.tech/latest">https://blog.windingtheropes.tech/latest</a>.</p></p>
<br>
<br>`, "An update on the state of Keeb, a project I can't seem to let go of."))
blogger.posts.addPost(new Post("can you even call this dynamic?", new Date(1659282780000), "Jack Anderson", [], `<p>
Starting earlier this week, I decided that I wanted to build a website. 
This idea was heavily fueled by the fact that I had just received approval for the GitHub Student Pack, which includes a free .tech domain, and tons of other perks. 
I've known HTML for a while now, but I've surely only scratched the surface because I've never had a website to build with it.
I also tried out React development, but without a definitve plan, it was hard to create anything.
Now that I have a domain, a Raspberry Pi, and even a Microsoft Azure VM Instance, including all the programming knowledge I've gained over the past two years, I'd say now is the time to create my website. And it should be special.
</p>
<p>
Well, about the special part: it looks cool, but under little examination you can tell that it's a completely static website. On the surface, static websites can be boring, and I would rather not write a Vanilla JS website messing with DOM.
So I used Node.js and Express.
Recently I'd learned Express from working with making APIs for some projects, and that you can make semi-static websites with it, or provide the backend for a full-fledged React app. 
No React today, but this website isn't completely static, or at least from my perspective.
</p>
<p>
There are two 'dynamic' parts of this website as it stands, and both of them are only dynamic on the server side, and that means this website is still a static website...
I'll still go on to explain them and how I classify them as sort of dynamic. Disagree with me if you will.
<br>
</p>
<h3>1. The /blog landing page</h3>
<p>
Though this entire blog is mostly made manually, I decided that there was one area that I wanted to be automated, to save me some work in the end. 
This area was loading a summary of blog posts on the /blog page. I wanted URLs to be simple, but the blog to be organized internally, so I worked with Express.js to dynamically create routes.
I decided to organize posts into folders, where each folder has a post.html and a data.json. Post.html is what is routed to the viewer's browser, under /blog/FOLDER_NAME.
Data.json is used for my 'dynamic' part of the website, the /blog landing page. Data.json holds the title of the post, and a simple description. That way, my server.js code can pull it and load some post-blocks into the /blog landing page automatically for me.
Blog.html's posts div contains only the string {POSTS} server side, so that it can be replaced with the dynamically created list of post div elements, by simply iterating through the posts folder.
In server.js, the /blog route is directed to a string, which is blog.html with its {POSTS} replaced with the actual autogenerated posts list.
</p>
<h3>2. The 404 page</h3>
<p>
This one is a lot simpler, rather than storing a string with html in javascript code, I created a 404.html file, then just added {URL} in the text, so it could be replaced server-side, depending on the invalid url the user tried to access. 
Of the two, though simpler, I feel that this one could be considered more dynamic than the other, because it actually depends upon user input.
</p>
<h3>epiphany</h3>
<p>
After writing this article and writing the code that got you to it, I realize how I'm really overcomplicating objectively simple tasks that could be done with a dynamically rendered framework. 
And being the type of person that can't leave things alone for long without thinking of something to improve them, I can say without a doubt this website won't be static forever. 
Enjoy it while it lasts ;)
</p>
<p>If you're a student and like tech, I highly suggest you sign up for the GitHub Student Developer Pack: <a href="https://education.github.com/pack">https://education.github.com/pack</a>.</p>`, "A jank rundown of how this jank website was made, and how I'll probably change it again."))
blogger.posts.addPost(new Post("Using the iPhone's Side Button to Trigger any iOS shortcut", new Date(1654315860000), "Jack Anderson", [], `<p>
I've never jailbroken my daily driver iPhone 12 mini, and I don't plan to anytime soon. 
I've tried my hands at many poweruser apps and even looked into sideloading apps with AltStore. 
Sure I could jailbreak and probably be fine, but I don't feel like risking it, and leaving the closed garden completely. 
I risk bricking my device, receive no more updates, and might not be able to revert at all.
</p>
<p>
Instead, I've been playing around with the Shortcuts app, and various other apps, which have me actually quite impressed with Apple. 
I've found shortcuts that can download YouTube and Instagram videos, and even running a shortcut with back-tap from Accessibility settings. 
The only thing is that while back-tap is cool, it's not viable when you have a phone case, and the force hurts sometimes.
</p>
<p>
This now brings me back to yesterday night when I had an idea; when I hear a song I like, I simply triple-click the side button and wait for Shazam to do its magic. 
So I navigated over to Accessibility Settings > Accessibility Shortcut (which is triggered by triple-clicking the side or home button), to find that unlike back-tap, only Accessibility features are available. 
</p>
<p>
Can't have that much control, I guess.
</p>
<p>
Before I gave up, I remembered that a while ago I must have bumped something, causing every triple-click of the side button to open Magnifier. 
This happens somewhat often as I typically double-click the side button for Apple Wallet. 
In the past weeks I've been working with Shortcuts and automations, including one to disable the Shortcuts notification when opening apps though skinned app icons and this made me realize that with any luck, Magnifier is a registered app and I can detect when it opens (which can only be from the accessibility shortcut).
</p>
<p>
Sure enough, it's available in the list of apps to detect opening. I simply grabbed a block that runs the Shazam shortcut when Magnifier opens. 
This works, but whilst detecting the song I'd be greeted with a magnified view of the scene infront of me. I returned to the Shortcuts app to see what I could do, and to my surprise, and excitement, there's a scripting feature to exit to the homescreen. 
Now, I can trigger any Shortcuts functionality I want, triple-clicking the side button, and for only a second or two will the Magnifier app show up. 
Pretty cool, huh?
</p>

<div class="row">
<div class="column">
    <img style="width:100%" src="/media/accessibility-shortcut-magnifier.png">
</div>
<div class="column">
    <img style="width:100%" src="/media/shortcut-when-app-opened-magnifier.png">
</div>
<div class="column">
    <img style="width:100%" src="/media/inside-song-detection-automation.png">
</div>
</div>`, "A quite hacky, but functional method of using triple-tap side button (or home button) to trigger any shortcut."))
blogger.save()