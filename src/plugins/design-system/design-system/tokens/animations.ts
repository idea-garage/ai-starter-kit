/**
 * アニメーション定義
 * 統一されたトランジションとアニメーションのシステム
 */

export const animations = {
  // Duration
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '750ms',
  },

  // Easing functions
  easing: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },

  // Transition presets
  transitions: {
    // Standard transitions
    smooth: {
      duration: '300ms',
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      property: 'all',
    },
    bounce: {
      duration: '500ms',
      easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      property: 'all',
    },
    elastic: {
      duration: '750ms',
      easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      property: 'all',
    },

    // Specific property transitions
    opacity: {
      duration: '200ms',
      easing: 'ease-in-out',
      property: 'opacity',
    },
    transform: {
      duration: '300ms',
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      property: 'transform',
    },
    colors: {
      duration: '200ms',
      easing: 'ease-in-out',
      property: 'background-color, border-color, color',
    },
  },

  // Keyframes
  keyframes: {
    fadeIn: {
      '0%': {
        opacity: '0',
        transform: 'translateY(10px)',
      },
      '100%': {
        opacity: '1',
        transform: 'translateY(0)',
      },
    },
    fadeOut: {
      '0%': {
        opacity: '1',
        transform: 'translateY(0)',
      },
      '100%': {
        opacity: '0',
        transform: 'translateY(-10px)',
      },
    },
    slideIn: {
      '0%': {
        opacity: '0',
        transform: 'translateX(-20px)',
      },
      '100%': {
        opacity: '1',
        transform: 'translateX(0)',
      },
    },
    slideOut: {
      '0%': {
        opacity: '1',
        transform: 'translateX(0)',
      },
      '100%': {
        opacity: '0',
        transform: 'translateX(20px)',
      },
    },
    scaleIn: {
      '0%': {
        opacity: '0',
        transform: 'scale(0.95)',
      },
      '100%': {
        opacity: '1',
        transform: 'scale(1)',
      },
    },
    scaleOut: {
      '0%': {
        opacity: '1',
        transform: 'scale(1)',
      },
      '100%': {
        opacity: '0',
        transform: 'scale(0.95)',
      },
    },
    pulse: {
      '0%, 100%': {
        opacity: '1',
      },
      '50%': {
        opacity: '0.5',
      },
    },
    spin: {
      '0%': {
        transform: 'rotate(0deg)',
      },
      '100%': {
        transform: 'rotate(360deg)',
      },
    },
    bounce: {
      '0%, 100%': {
        transform: 'translateY(-25%)',
        animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
      },
      '50%': {
        transform: 'translateY(0)',
        animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
      },
    },
    mystical: {
      '0%': {
        opacity: '0.3',
        transform: 'scale(1)',
      },
      '50%': {
        opacity: '0.6',
        transform: 'scale(1.02)',
      },
      '100%': {
        opacity: '0.3',
        transform: 'scale(1)',
      },
    },
  },

  // Animation presets
  presets: {
    fadeIn: {
      keyframes: 'fadeIn',
      duration: '300ms',
      easing: 'ease-out',
      fillMode: 'both',
    },
    fadeOut: {
      keyframes: 'fadeOut',
      duration: '200ms',
      easing: 'ease-in',
      fillMode: 'both',
    },
    slideIn: {
      keyframes: 'slideIn',
      duration: '300ms',
      easing: 'ease-out',
      fillMode: 'both',
    },
    slideOut: {
      keyframes: 'slideOut',
      duration: '200ms',
      easing: 'ease-in',
      fillMode: 'both',
    },
    scaleIn: {
      keyframes: 'scaleIn',
      duration: '200ms',
      easing: 'ease-out',
      fillMode: 'both',
    },
    scaleOut: {
      keyframes: 'scaleOut',
      duration: '150ms',
      easing: 'ease-in',
      fillMode: 'both',
    },
    pulse: {
      keyframes: 'pulse',
      duration: '2s',
      easing: 'ease-in-out',
      iterationCount: 'infinite',
    },
    spin: {
      keyframes: 'spin',
      duration: '1s',
      easing: 'linear',
      iterationCount: 'infinite',
    },
    bounce: {
      keyframes: 'bounce',
      duration: '1s',
      easing: 'ease-in-out',
      iterationCount: 'infinite',
    },
    mystical: {
      keyframes: 'mystical',
      duration: '3s',
      easing: 'ease-in-out',
      iterationCount: 'infinite',
    },
  },
} as const;
