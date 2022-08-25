import React from "react";
import GeneralPage from '../components/templates/general'

class Blog extends React.Component {
    render() {
        return (
            <GeneralPage active="blog">
                <h1>the notebook</h1>
                <p class="tagline noindent">A blog where I sometimes post my ideas, thoughts and discoveries.</p>
                <br/>
                    <div class="posts">
                        {/* {POSTS} */}
                    </div>
            </GeneralPage>
        );
    }
}

export default Blog;