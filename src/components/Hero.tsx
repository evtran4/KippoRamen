import styles from './Hero.module.css';
import logo from '../assets/logo.png';
import toast from '../assets/toast.png'
import uberEats from '../assets/uber-eats.png'
import doordash from '../assets/doordash.png'
import heroSpread from '../assets/hero-spread.png';
import { useNavigate } from 'react-router-dom';
import ReviewScroll from './ReviewScroll';

function Hero() {
  const navigate = useNavigate()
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
            <br></br><br></br><br></br>
            Join us at 606 S Broadway, Baltimore, MD 21231
          </p>

          <button
            type="button"
            className={`${styles.cta} ${styles.animate} ${styles.ctaAnim}`}
            onClick={() => {
              navigate("/Menu");
            } }
          >
            View Our Menu
          </button>
        </div>

        <div className={`${styles.imageSide} ${styles.animate} ${styles.imageAnim}`}>
          <img
            src={heroSpread}
            alt="A spread of ramen, gyoza, fried chicken and rice at Kippo Ramen" />
        </div>
      </section>

      <section className={styles.bottomBar}>
        <div className={styles.orderRow}>
          <h2 className={styles.orderLabel}>Order Online</h2>
          <div className={styles.onlineOrder}>
            <a
              href="https://order.toasttab.com/online/kippo-ramen-606-s-broadway"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={toast} alt="Order Kippo Ramen through Toast (opens in a new tab)" />
            </a>
            <a
              href="https://www.ubereats.com/store/kippo-ramen/FdMFTj7LTWOEUFTAiIKTyQ?srsltid=AfmBOoqU-Vqbkij7WYhCdxyStJdlIkizml854ijzVO-Sav3umWoyVMY-"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={uberEats} alt="Order Kippo Ramen through Uber Eats (opens in a new tab)" />
            </a>
            <a
              href="https://www.doordash.com/store/kippo-ramen-baltimore-25458769/25836351/?srsltid=AfmBOopOzcSrn111dgMC8V9yzfQnJSf-WdRvV2O2Ui-7Id32L9q9xS9V"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={doordash} alt="Order Kippo Ramen through DoorDash (opens in a new tab)" />
            </a>
          </div>
        </div>

        <div className={styles.barDivider} />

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