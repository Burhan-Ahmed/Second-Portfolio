import Image from "next/image";
import { credentials } from "@/data/credentials";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="section section-tinted">
      <div className="container">
        <div className="section-heading">
          <p>06 / Certifications &amp; recognition</p>
          <h2>Credentials built on practice.</h2>
        </div>
        <div className="credential-grid">
          {credentials.map((credential) => (
            <article className="credential-card" key={credential.title}>
              <div className="credential-topline">
                <div className="credential-issuer">
                  {credential.logo && (
                    <div className="credential-brand">
                      <Image src={credential.logo} alt="" width={36} height={36} sizes="32px" />
                    </div>
                  )}
                  <span>{credential.issuer}</span>
                </div>
                <span>{credential.type}</span>
              </div>
              <h3>{credential.title}</h3>
              <p>{credential.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
