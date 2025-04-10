import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import styles from './about.module.css';


const About = () => {
  return (
    <main className={styles.main}>
      <section className={styles.heroSection}>
        <div className={styles.leftContent}>
          <div className={styles.breadcrumb}>
            <span>Home</span> <span className={styles.arrow}>&gt;</span> <span className={styles.highlight}>About us</span>
          </div>
          <h1 className={styles.title}>Lorem Ipsum is simply dummy text of the printing and.</h1>
          <p className={styles.description}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
            standard dummy text ever since the 1500s.
          </p>
          <Link href="#">
            <button className={styles.cta}>Get in touch →</button>
          </Link>
        </div>

        <div className={styles.rightImage}>
          <Image src="/muqecha logo.jpg" alt="Muqecha Studios" width={300} height={300} />
          <h2 className={styles.logoText}>Muqecha Studios</h2>
        </div>
      </section>

      <section className={styles.whyUsSection}>
        <h2 className={styles.whyTitle}>Why work with us</h2>
        <div className={styles.cardsContainer}>
          <div className={styles.card}>
            <h3>Fresh Ideas</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
              standard dummy text ever since the 1500s,
            </p>
            <button className={styles.cardButton}>Read More</button>
          </div>
          <div className={styles.card}>
            <h3>Creative Design</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
              standard dummy text ever since the 1500s,
            </p>
            <button className={styles.cardButton}>Read More</button>
          </div>
          <div className={styles.card}>
            <h3>On-Time Schedule</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s
              standard dummy text ever since the 1500s,
            </p>
            <button className={styles.cardButton}>Read More</button>
          </div>
        </div>
      </section>

      {/* Team Member Section */}
<section className={styles.teamSection}>
<h2 className={styles.teamTitle}>Our Team</h2>
  <div className={styles.teamContainer}>
    {/* Left: Profile Image */}
    <div className={styles.profileImage}>
      <Image
        src="/yohanes.jpg" 
        alt="Yohanes Fikru"
        width={350}
        height={500}
        className={styles.roundedImage}
      />
    </div>

    {/* Right: Info and Images */}
    <div className={styles.profileInfo}>
      <h2 className={styles.name}>Yohanes Fikru</h2>
      <p className={styles.roles}>
        Studio Head <span>|</span> Unity Developer <span>|</span> Project Manager
      </p>

    <main className={styles.container}>
      <div className={styles.grid}>
        <div className={styles.leftColumn}>
          <div className={styles.topRow}>
            <div className={styles.imageBo}>
              <Image
                src="/astu-logo.png"
                alt="ASTU Logo"
                width={300}
                height={200}
                className={styles.image}
              />
            </div>
            <div className={styles.imageBo}>
              <Image
                src="/goteb.png"
                alt="Goteb Game"
                width={300}
                height={200}
                className={styles.image}
              />
            </div>
          </div>
          <div className={styles.bottomRow}>
            <Image
              src="/icpc.png"
              alt="ICPC Foundation"
              width={620}
              height={200}
              className={styles.image}
            />
          </div>
        </div>

        <div className={styles.rightColumn}>
          <Image
            src="/cpu-game.png"
            alt="CPU Info"
            width={300}
            height={600}
            className={styles.image}
          />
        </div>
      </div>
    </main>
  

    </div>
  </div>
</section>

{/* Artist Section */}
<section className={styles.artistSection}>
  <div className={styles.artistContainer}>
    {/* Left: Image */}
    <div className={styles.artistImage}>
      <Image
        src="/Biruk.png" // 
        alt="Biruk Yohannes"
        width={400}
        height={500}
        className={styles.roundedImage}
      />
    </div>

    {/* Right: Info */}
    <div className={styles.artistInfo}>
      <h2 className={styles.artistName}>Biruk Yohannes</h2>
      <p className={styles.artistRoles}>
        Art Director <span>|</span> 3D Artist <span>|</span> Unity Developer
      </p>

      <div className={styles.artworkGrid}>
        <Image src="/art1.png" alt="Artwork 1" width={180} height={100} />
        <Image src="/art2.png" alt="Artwork 2" width={180} height={100} />
        <Image src="/art3.png" alt="Artwork 3" width={180} height={100} />
        <Image src="/art4.png" alt="Artwork 4" width={180} height={100} />
        <Image src="/art5.png" alt="Artwork 5" width={180} height={100} />
        <Image src="/astu-logo.png" alt="Artwork 6" width={180} height={100} />
      </div>
    </div>
  </div>
</section>

{/* Studio Carousel Section */}
<section className={styles.carouselSection}>
  <h2 className={styles.carouselTitle}>Inside Our Studio</h2>
  <div className={styles.carouselWrapper}>
    <div className={styles.carouselImages}>
      <Image src="/studio1.jpg" alt="Studio Photo 1" width={400} height={300} />
      <Image src="/studio2.jpg" alt="Studio Photo 2" width={400} height={300} />
    </div>

    <div className={styles.carouselIndicators}>
      <span className={`${styles.dot} ${styles.active}`}></span>
      <span className={styles.dot}></span>
      <span className={styles.dot}></span>
      <span className={styles.dot}></span>
    </div>

    <div className={styles.carouselControls}>
      <button className={styles.arrowBtn}>
        <span className={styles.arrow}>&larr;</span>
      </button>
      <button className={styles.arrowBtnActive}>
        <span className={styles.arrow}>&rarr;</span>
      </button>
    </div>
  </div>
</section>


    </main>
  );
};

export default About;