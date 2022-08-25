import Footer from '../footer'
import React from 'react';

class Blogpost extends React.Component {
    render() {
        return (
            <div className="blog">
                <a href="/blog">{`< back`}</a>
                <h1>{this.props.title}</h1>
                <p class="date noindent">{this.props.date} | {this.props.time}</p> 
                <p class="tagline noindent">{this.props.tagline}</p> 
                <br/>
                <div className="postContent">
                    {this.props.body}
                </div>
            </div>
        );
    }
}

export default Blogpost;