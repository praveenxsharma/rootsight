"use client";

import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

function JaipurTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      setTime(clock.format(new Date()));
      timer = setTimeout(update, 60_000 - Date.now() % 60_000);
    }
    update();
    return () => clearTimeout(timer);
  }, []);
  return <span className="edition-label">Jaipur {time && <time>{time} IST</time>}</span>;
}

export type ContactPurpose = "contact" | "demo" | "disclosure";

const headings = {
  contact: ["Contact", "us."],
  demo: ["Book a", "demo."],
  disclosure: ["Report an", "issue."],
};

export function ContactPostcard({purpose}: {purpose:ContactPurpose}) {
  const [title, accent] = headings[purpose];
  return <div className="postcard">
    <img className="edition-scene" src="/images/rootsight-jaipur.webp" alt="" fetchPriority="high"/>
    <div className="edition-enter">
      <h1>{title} <em>{accent}</em></h1>
      <p>A founder will reply by email.</p>
    </div>
    <div className="postcard-info">
      <address className="rs-contact-details">
        <a href={"mailto:"+SITE_CONFIG.email}>{SITE_CONFIG.email} <ArrowUpRight size={17}/></a>
        <a href={"tel:"+SITE_CONFIG.phone}>{SITE_CONFIG.phoneDisplay} <ArrowUpRight size={17}/></a>
        <span>{SITE_CONFIG.streetAddress}, {SITE_CONFIG.location}</span>
      </address>
      <div><JaipurTime/><a href="/rootsight.vcf" download>Save contact <ArrowDownToLine size={14}/></a></div>
    </div>
  </div>;
}
