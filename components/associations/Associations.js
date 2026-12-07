import { useEffect, useRef } from 'react';
// import Image from 'next/image';
import Styles from './association.module.css';
import BottomGlitter from '../StyledText/BottomGlitter';

function Associations() {
  return (
    <section className="container-70">
      <div className="my-12 mb-14 sm:my-6 sm:mb-10">
        <span className="winter-eyebrow mb-3">Campus Chapters</span>
        <div>
          <BottomGlitter text="Our Associations" />
        </div>
      </div>
      <div className={Styles.associationContainer}>
        <div className={Styles.associationMenuContainer}>
          <div className={Styles.associationMenu}>
            <div className={Styles.associationMenuItem}>
              <a href="#aws">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/aws.png"
                  alt="AWS Student Builder Group (SBG), BIT Sindri"
                />
              </a>
            </div>
            <div className={Styles.associationMenuItem}>
              <a href="#hackerrank">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/hackerrank.jpg"
                  alt="HackerRank Campus Crew"
                />
              </a>
            </div>
            <div className={Styles.associationMenuItem}>
              <a href="#gdsc">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/gdsc.png"
                  alt="Google Developers Student Clubs, BIT Sindri"
                />
              </a>
            </div>
            <div className={Styles.associationMenuItem}>
              <a href="#algorand">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/algo.png"
                  alt="Algorand Student Chapter, BIT Sindri"
                />
              </a>
            </div>
            <div className={Styles.associationMenuItem}>
              <a href="#gfg">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/gfg.png"
                  alt="GeeksForGeeks Student Chapter, BIT Sindri"
                />
              </a>
            </div>
            <div className={Styles.associationMenuItem}>
              <a href="#codechef">
                <img
                  className={Styles.associationImage}
                  src="/sponsors/codechef.jpg"
                  alt="Codechef Student Chapter, BIT Sindri"
                />
              </a>
            </div>
          </div>
        </div>
        <div className={Styles.associationContentContainer}>
          <Content id="aws">
            <h2>AWS Student Builder Group (SBG), BIT Sindri</h2>
            <p>
              AWS Student Builder Group (SBG) at BIT Sindri is a student-led
              community dedicated to Cloud Computing, AWS, AI, and DevOps. It
              provides students with hands-on learning opportunities through
              workshops, projects, technical sessions, and community-driven
              initiatives, helping them build industry-relevant skills and
              connect with the global AWS ecosystem.
            </p>
          </Content>
          <Content id="hackerrank">
            <h2>HackerRank Campus Crew</h2>
            <p>
              HackerRank Campus Crew is a student leadership program that
              empowers students to build and nurture coding communities on their
              campuses. Campus Crew members organize technical events, coding
              challenges, and learning initiatives that help students enhance
              their programming and problem-solving skills while preparing for
              future career opportunities in technology.
            </p>
          </Content>
          <Content id="gdsc">
            <h2>Google Developer Student Club, BIT Sindri</h2>
            <p>
              Developer Student Club BITS is inspired by the Google
              Developers&apos; Family. The motive is to create a local ecosystem
              of Developers in and around the Campus. And having fun doing it.
            </p>
          </Content>
          <Content id="algorand">
            <h2>Algorand Blockchain Community, BIT Sindri</h2>
            <p>
              Algorand Blockchain Community at BIT Sindri is dedicated to
              spreading awareness and innovation in the field of blockchain
              technology and Web3. In collaboration with Algorand, our chapter
              aims to provide students with opportunities to explore
              decentralized technologies, smart contracts, and real-world
              blockchain applications.
            </p>
          </Content>
          <Content id="gfg">
            <h2>GeeksforGeeks Student Chapter, BIT Sindri</h2>
            <p>
              GeeksforGeeks Student Chapters are university based community
              chapters for students interested in Computer Science and other
              core technical competencies. By joining a GeeksforGeeks Student
              Chapter, students grow their knowledge in a peer-to-peer learning
              environment and build effective and optimized solutions for local
              businesses and their community.
            </p>
          </Content>
          <Content id="codechef">
            <h2>Codechef Chapter, BIT Sindri</h2>
            <p>
              CodeChef BIT Sindri Chapter, want to enhance the coding culture in
              our college and promote competitive programming. We want to
              encourage more and more students to deep dive into the field of
              competitive programming not just for the sake of getting placed in
              a product based company but to take up competitive programming for
              the fun of it.
            </p>
          </Content>
        </div>
      </div>
    </section>
  );
}

export default Associations;

function Content({ id = '', className = '', children }) {
  const ref = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        if (window.innerHeight + 100 > ref.current.getBoundingClientRect().y) {
          ref.current.classList.add('active');
        } else {
          ref.current.classList.remove('active');
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div
      ref={ref}
      id={id}
      className={`${Styles.associationContent} fadeonscroll ${className}`}
    >
      {children}
    </div>
  );
}
