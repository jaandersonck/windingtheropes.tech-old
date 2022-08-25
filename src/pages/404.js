function NotFound() {
    return (
        <div>
            <a href="/">{`< home`}</a>
            <h1>welp, 404</h1>
            <p class="noindent">The page {URL} couldn't be found on the server.</p>
            <br></br>
        </div>
    );
}

export default NotFound;