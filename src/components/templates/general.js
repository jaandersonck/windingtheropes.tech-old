import React from "react";
import Navbar from "../navbar"
import Footer from "../footer"

class General extends React.Component {
    render() {
    return (
         <div>
            <Navbar/>
            {this.props.children}
            <Footer/>
          </div>
     );
    }
  }
    
  export default General;