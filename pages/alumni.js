import Head from 'next/head';
import BottomGlitter from '@/components/StyledText/BottomGlitter';
import Screen from '../components/screen/Screen';
import TeamCard from '../components/teams/TeamCard';
import Styles from '../components/teams/Team.module.css';
import {
  TeamData2k16,
  TeamData2k17,
  TeamData2k18,
  TeamData2k19,
  TeamData2k20,
  TeamData2k21,
} from '../lib/data/AlumniData';

function Alumni() {
  return (
    <Screen>
      <Head>
        <title>Our Notable Alumni ✨</title>
        <meta
          name="description"
          content="Alumni of HnCC (Hackathon & Coding Club), BIT Sindri, Dhanbad"
        />
        <meta
          name="keywords"
          content="HTML, CSS, JavaScript, ReactJS, NextJS, TailwindCSS, HnCC, Team of HnCC, Hackathon & Coding Club, BIT Sindri, Dhanbad"
        />
      </Head>
      <section className="mt-16 mb-12 container-70">
        <div className="my-12 w-full text-center">
          <span className="winter-eyebrow mb-3">Legacy & Mentors</span>
          <div>
            <BottomGlitter text="Our Notable Alumni ✨" />
          </div>
          <h3 className="text-lg text-snow-mist mt-6 max-w-2xl mx-auto">
            Nobody is bothered about an institution more than its alumni.
            <br />
            <span className="text-sm font-mono text-glacier mt-2 inline-block">
              — N.R. Narayan Murthy
            </span>
          </h3>
        </div>
        <h2 className={Styles.postHead}>Batch 2K16 (Founding Members)</h2>
        <div className={Styles.cardContainer}>
          {TeamData2k16.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k16/${item.imageSrc}.jpg`}
                lazyImageSrc={`/teams/2k16/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>

        <h2 className={Styles.postHead}>Batch 2K17</h2>
        <div className={Styles.cardContainer}>
          {TeamData2k17.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k17/${item.imageSrc}.jpg`}
                lazyImageSrc={`/teams/2k17/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>

        <h2 className={Styles.postHead}>Batch 2K18</h2>
        <div className={`${Styles.cardContainer}`}>
          {TeamData2k18.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k18/${item.imageSrc}.jpg`}
                lazyImageSrc={`/teams/2k18/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>

        <h2 className={Styles.postHead}>Batch 2K19</h2>
        <div className={`${Styles.cardContainer}`}>
          {TeamData2k19.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k19/${item.imageSrc}.jpg`}
                lazyImageSrc={`/teams/2k19/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>

        <h2 className={Styles.postHead}>Batch 2K20</h2>
        <div className={`${Styles.cardContainer}`}>
          {TeamData2k20.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k20/${item.imageSrc}.jpg`}
                lazyImageSrc={`/teams/2k20/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>

        <h2 className={Styles.postHead}>Batch 2K21</h2>
        <div className={`${Styles.cardContainer}`}>
          {TeamData2k21.map((item, index) => {
            return (
              <TeamCard
                key={`${String(index)}-team`}
                name={item.name}
                title={item.title}
                company={item.company}
                imageSrc={`/teams/2k21/${item.imageSrc}.JPG`}
                lazyImageSrc={`/teams/2k21/lazy/${item.imageSrc}-min.jpg`}
                socials={item.socials}
              />
            );
          })}
        </div>
      </section>
    </Screen>
  );
}
// npm run style: all
export default Alumni;
