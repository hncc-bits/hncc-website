const snowConfig = {
  autoPlay: true,
  background: {
    color: {
      value: 'transparent',
    },
  },
  detectRetina: true,
  fpsLimit: 60,
  fullScreen: {
    enable: true,
    zIndex: 1,
  },
  interactivity: {
    detectsOn: 'window',
    events: {
      onClick: {
        enable: false,
        mode: [],
      },
      onHover: {
        enable: false,
        mode: [],
      },
      resize: {
        delay: 0.5,
        enable: true,
      },
    },
  },
  particles: {
    color: {
      value: ['#ffffff', '#e0f2fe', '#bae6fd'],
    },
    move: {
      direction: 'bottom',
      drift: 0.1,
      enable: true,
      outModes: {
        default: 'out',
      },
      random: true,
      speed: {
        min: 0.15,
        max: 0.55,
      },
      straight: false,
    },
    number: {
      density: {
        enable: true,
        width: 1920,
        height: 1080,
      },
      value: 95,
    },
    opacity: {
      value: {
        min: 0.25,
        max: 0.8,
      },
    },
    shape: {
      type: 'circle',
    },
    size: {
      value: {
        min: 1.5,
        max: 4.5,
      },
    },
    wobble: {
      distance: 5,
      enable: true,
      speed: {
        angle: 2,
        move: 1.5,
      },
    },
  },
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
  motion: {
    disable: false,
    reduce: {
      factor: 4,
      value: true,
    },
  },
};
export default snowConfig;
    