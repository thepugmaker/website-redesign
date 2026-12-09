'use client'

import Image from "next/image";
import type { Metadata } from "next";
import { useRouter } from 'next/navigation'
import React, { useEffect, useState, useRef } from 'react';
import { gsap } from "gsap";
import AboutMe from "./components/aboutme";
import Contact from "./components/contact";
import CommitCard from "./components/footer";
import Pancake from "./components/pancake";

console.log("https://github.com/thepugmaker/website-redesign");

export default function Home() {
  const router = useRouter()
    const [commitMessage, setCommitMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const maininfo = useRef(null);

    const today = new Date();
   
    useEffect(() => {
      const repoUrl = 'https://api.github.com/repos/thepugmaker/website-redesign/commits';
  
      const fetchCommitMessage = async () => {
          const response = await fetch(repoUrl);
  
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
  
          const data = await response.json();
          setCommitMessage(data[0].commit.message);
          setLoading(false);
      };
  
      fetchCommitMessage();
    }, []);
    
    useEffect(() => {
      const elements = gsap.utils.toArray(".animate");

      elements.forEach((el, i) => {
        gsap.fromTo(
          elements,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 2,
            ease: "power3.out",
            delay: i * 0.2 
          }
        );
      });
    }, []);

    const togglePancakeDivs = () => {
      setPancakePics(!showPancakePIcs);
    };
    
    useEffect(() => {
      const elements = gsap.utils.toArray(".animate");

      elements.forEach((el, i) => {
        gsap.fromTo(
          elements,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 2,
            ease: "power3.out",
            delay: i * 0.2 
          }
        );
      });
    }, []);

  return (
    <div>
      <AboutMe />

      <Pancake
        title="Pancake Photos"
        photos={[
          { src: '/images/pancake/photo1.jpg', alt: 'Pancake1' },
          { src: '/images/pancake/photo2.jpg', alt: 'Pancake2' },
          { src: '/images/pancake/photo3.jpg', alt: 'Pancake3' },
        ]}
      />
      <div className="mb-4"></div>
      <CommitCard commitMessage={commitMessage} />
      <div className="mb-18"></div>
    </div>
  );
}
