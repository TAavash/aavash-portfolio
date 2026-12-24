import birdImg from '../assets/loader/logo-bird.png';
import textImg from '../assets/loader/logo-text.png';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center">
      <div className="relative h-24 w-24">
        <img
          src={birdImg}
          alt="Aavash Logo Bird"
          className="absolute left-0 top-0 h-full w-full object-contain"
        />
        <img
          src={textImg}
          alt="Rotating Logo Text"
          className="animate-spin-slow absolute left-0 top-0 h-full w-full object-contain"
        />
      </div>
    </div>
  );
};

export default Loader;