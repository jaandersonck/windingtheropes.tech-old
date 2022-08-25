import React from 'react';
import GeneralPage from '../components/templates/general';

function Contact() {
  return (
    <GeneralPage active="contact">
        <h1>contact me</h1>
        <p class="tagline noindent">let's get in touch</p> 
        <br/>
        <p class="noindent">If you're interested in my resumé or have other inquiries, you can email me at <strong>jack@windingtheropes.tech</strong></p>
        <br/>
      </GeneralPage>
  );
}

export default Contact;
