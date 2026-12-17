import DecryptedText from "../components/DecryptedText";
import { lazy, Suspense } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import GalleryCarousel from "../components/GalleryCarousel";
import GalleryViewer from "../components/GalleryViewer";
import "./Certifications.css";

import cert1 from "../assets/cert1.png";
import cert2 from "../assets/cert2.png";
import cert3 from "../assets/cert3.png";
import cert4 from "../assets/cert4.png";
import cert5 from "../assets/cert5.png";
import cert6 from "../assets/cert6.png";
import cert7 from "../assets/cert7.png";
import cert8 from "../assets/cert8.png";
import cert9 from "../assets/cert9.png";
import cert10 from "../assets/cert10.png";

const PdfViewerLightbox = lazy(() => import("../components/PdfViewerLightbox"));

const certificates = [
  {
    title: "Cisco Certified Specialist – Enterprise Core", thumb: cert1, issuer: "Cisco", issued: "Sep 2024", expires: "Sep 2027",
    badge: {
      image: "enterprise-core",
      href: "https://www.credly.com/org/cisco/badge/cisco-certified-specialist-enterprise-core",
      label: "See Cisco’s Enterprise Core badge description on Credly",
    },
  },
  {
    title: "CCNA – Routing & Switching", thumb: cert2, issuer: "Cisco", issued: "Aug 2017", expires: "Aug 2020",
    badge: {
      image: "ccna-routing-switching",
      credlyId: "5b8737c4-37e6-44b7-bb8d-f8dfb360b093",
    },
  },
  {
    title: "Computer Hardware Basics", thumb: cert3, issuer: "Cisco Networking Academy", issued: "Oct 2023",
    badge: {
      image: "hardware-basics",
      credlyId: "9af029d1-967d-467f-8e2b-af00352a8de7",
    },
  },
  {
    title: "Endpoint Security", thumb: cert4, issuer: "Cisco Networking Academy", issued: "Nov 2023",
    badge: {
      image: "endpoint-security",
      credlyId: "ed33fca3-f5a6-4df8-8b9f-16bf207a137a",
    },
  },
  {
    title: "Introduction to Cybersecurity", thumb: cert5, issuer: "Cisco Networking Academy", issued: "Aug 2022",
    badge: {
      image: "intro-cybersecurity",
      credlyId: "844924c5-536d-4d43-ac13-80bd35e39df0",
    },
  },
  {
    title: "Introduction to Java", thumb: cert6, issuer: "Sololearn", issued: "Jul 2025",
    badge: {
      image: "intro-java",
      href: "https://www.sololearn.com/en/certificates/CC-IGUFVSE7",
      label: "View my Introduction to Java certificate on Sololearn",
    },
  },
  {
    title: "Network Support & Security", thumb: cert7, issuer: "Cisco Networking Academy", issued: "Nov 2023",
    badge: {
      image: "network-support-security",
      credlyId: "ace33b8f-f446-4621-ab35-d6d0bfcab4b4",
    },
  },
  {
    title: "Networking Basics", thumb: cert8, issuer: "Cisco Networking Academy", issued: "Sep 2022",
    badge: {
      image: "networking-basics",
      credlyId: "a38b6de3-5f70-4447-9969-0ab71610336e",
    },
  },
  {
    title: "Networking Devices and Initial Configuration", thumb: cert9, issuer: "Cisco Networking Academy", issued: "Nov 2023",
    badge: {
      image: "networking-devices",
      credlyId: "9b16965e-627c-4ba0-8da9-4fa6f616ff71",
    },
  },
  {
    title: "Python Essentials 1", thumb: cert10, issuer: "Cisco Networking Academy", issued: "Oct 2023",
    badge: {
      image: "python-essentials-1",
      credlyId: "7b555ce9-d393-4d62-94af-dbd29d503894",
    },
  },
];

function renderBadge({ title, issuer, badge }, active) {
  const label = badge.label ?? `View my ${title} badge on Credly`;
  const shape = issuer === "Cisco" ? "round" : "square";
  const icon = <img src={`/assets/badges/${badge.image}.webp`} alt="" draggable="false" decoding="async" />;

  if (!active) {
    return <span className="credential-badge" data-shape={shape} aria-hidden="true">{icon}</span>;
  }

  return (
    <a className="credential-badge" data-cursor-target="" data-shape={shape}
      href={badge.href ?? `https://www.credly.com/badges/${badge.credlyId}/public_url`}
      target="_blank" rel="noreferrer" title={label} aria-label={label} draggable="false">
      {icon}
      <span className="credential-badge__arrow" aria-hidden="true"><FaArrowUpRightFromSquare /></span>
    </a>
  );
}

function renderCertificateCaption(certificate) {
  return (
    <>
      <p className="credential-info__issuer">{certificate.issuer}</p>
      <h2>{certificate.title}</h2>
      <p className="credential-info__date">
        {certificate.expires ? "Issued " : "Completed "}{certificate.issued}
        {certificate.expires && <span>Valid through {certificate.expires}</span>}
      </p>
    </>
  );
}

function renderCertificateViewer(certificate, view, onClose) {
  const url = "/assets/cert" + (view.index + 1) + ".pdf";
  return (
    <GalleryViewer title={certificate.title} closeLabel="Close certificate" view={view} onClose={onClose}
      actions={<a href={url} target="_blank" rel="noreferrer">Open PDF <FaArrowUpRightFromSquare aria-hidden="true" /></a>}>
      <div className="credential-viewer__document">
        <Suspense fallback={<div className="credential-viewer__preview"><img src={certificate.thumb} alt="" /><p role="status">Loading certificate…</p></div>}>
          <PdfViewerLightbox fileUrl={url} />
        </Suspense>
      </div>
    </GalleryViewer>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="certifications-page" aria-labelledby="credentials-heading">
      <span className="spy-marker" />
      <div className="credential-gallery">
        <header className="credential-header">
          <div className="credential-heading-copy">
            <h1 id="credentials-heading">
              <DecryptedText text="Professional" animateOn="view" sequential speed={45} revealDirection="center" />{" "}
              <span className="credential-title-accent"><DecryptedText text="Certifications" animateOn="view" sequential speed={45} revealDirection="center" revealDelay={75} /></span>
            </h1>
            <p>Networking, security, hardware, and programming credentials.</p>
          </div>
          <a className="credential-credly cursor-target" href="https://www.credly.com/users/mohammadreza-heidarpoor" target="_blank" rel="noreferrer">
            Verify on Credly <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </header>
        <GalleryCarousel items={certificates} label="Certification gallery" itemLabel="certificate"
          viewLabel="View certificate" renderBadge={renderBadge} renderCaption={renderCertificateCaption} renderViewer={renderCertificateViewer} />
      </div>
    </section>
  );
}
