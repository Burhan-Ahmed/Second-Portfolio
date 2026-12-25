import { HiOutlineMail } from "react-icons/hi";

const email = "burhan.ahmed60090@gmail.com";

export default function ContactSection() {
  return (
    <footer id="contact">
      <div className="container footer-inner">
        <div>
          <p>Have a project in mind?</p>
          <h2>Let’s build something intelligent.</h2>
        </div>
        <a className="button button-primary" href={`mailto:${email}`}>
          <HiOutlineMail /> Get in touch
        </a>
      </div>
    </footer>
  );
}
