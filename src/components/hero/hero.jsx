import './hero.css';
import perfumeBottleRed from '../../assets/perfume-bottle-red.png';
import perfumeglassy from '../../assets/perfume-hero.webp';

const Hero = () => {
    return (
        <>
            <section className="hero-container">
                {/* Background Branding */}
                <div className="bg-text-wrapper">
                    <h1 className="brand-main">VICTORIA</h1>
                    <h1 className="brand-main">SECRET</h1>
                </div>

                {/* Perfume Bottle */}
                <div className="product-stage">
                    <img
                        src={perfumeglassy}
                        alt="Bombshell Intense"
                        className="perfume-img"
                    />
                </div>

                {/* Bottom Text - Ab yeh main font jaisa hai */}
                <div className="bottom-content">
                    <h3 className="sub-text">LONG LASTING</h3>
                    <h3 className="sub-text">PERFUMES</h3>
                </div>
            </section>

            <section className="hero-container">
                {/* Background Branding */}
                <div className="bg-text-wrapper">
                    <h1 className="brand-main">VICTORIA</h1>
                    <h1 className="brand-main">SECRET</h1>
                </div>

                {/* Perfume Bottle */}
                <div className="product-stage">
                    <img
                        src={perfumeBottleRed}
                        alt="Bombshell Intense"
                        className="perfume-img"
                    />
                </div>

                {/* Bottom Text - Ab yeh main font jaisa hai */}
                <div className="bottom-content">
                    <h3 className="sub-text">LONG LASTING</h3>
                    <h3 className="sub-text">PERFUMES</h3>
                </div>
            </section>
        </>
    );
};

export default Hero;