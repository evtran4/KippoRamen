import styles from './Hero.module.css';
import logo from '../assets/logo.png';
import heroSpread from '../assets/hero-spread.png';
import { ORDER_URL } from '../ordering';
import ReviewScroll from './ReviewScroll';

function Hero() {
  return (
    <div className="page">
      <section className={styles.hero}>
        <div className={styles.panel}>

          <div className={styles.titleContainer}>
            <h1>
              <img
                src={logo}
                alt="Kippo Ramen"
                className={`${styles.logo} ${styles.animate} ${styles.logoAnim}`} />
            </h1>

            <p className={`${styles.tagline} ${styles.animate} ${styles.taglineAnim}`}>
              Authentic Japanese Cuisine
            </p>
          </div>

          <hr className={`${styles.divider} ${styles.animate} ${styles.dividerAnim}`} />

          <p className={`${styles.copy} ${styles.animate} ${styles.copyAnim}`}>
            We offer authentic ramen dishes, including{' '}
            <span className={styles.accent}>Hakata tonkotsu</span>, rich{' '}
            <span className={styles.accent}>Sapporo miso</span>, and vegetarian
            and vegan options. Enjoy delicious meals served by our friendly,
            attentive staff in a relaxing atmosphere.
          </p>

          <div className={styles.orderCta}>
            <a
              className={styles.cta}
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order Now through Toast (opens in a new tab)"
              aria-describedby="order-options"
            >
              Order Now
            </a>
            <p id="order-options">Pickup &amp; Delivery</p>
          </div>

          <section className={styles.visit} aria-label="Visit Kippo Ramen">
            <div>
              <h2>Address</h2>
              <address>606 S Broadway<br />Baltimore, MD 21231</address>
            </div>
            <div>
              <h2>Restaurant Hours</h2>
              <dl>
                <dt>Mon</dt><dd>5–8:30 PM</dd>
                <dt>Tue–Thu</dt>
                <dd>11:30 AM–2:30 PM <span>&amp; 5–8:30 PM</span></dd>
                <dt>Fri</dt>
                <dd>11:30 AM–2:30 PM <span>&amp; 5–10 PM</span></dd>
                <dt>Sat</dt><dd>11:30 AM–10 PM</dd>
                <dt>Sun</dt><dd>11:30 AM–8:30 PM</dd>
              </dl>
            </div>
          </section>
        </div>

        <div className={`${styles.imageSide} ${styles.animate} ${styles.imageAnim}`}>
          <img
            src={heroSpread}
            alt="A spread of ramen, gyoza, fried chicken and rice at Kippo Ramen" />
        </div>
      </section>

      <section className={styles.bottomBar}>
        <div className={styles.reviewsBlock}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.reviewsLabel}>What Our Guests Say</h2>
            <span className={styles.reviewsSub}>
              <span role="img" aria-label="Five stars">★★★★★</span> &nbsp;Google Reviews
            </span>
          </div>
          <div className={styles.reviewScrollContainer}>
            <ReviewScroll></ReviewScroll>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
