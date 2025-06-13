export const fadeInUpContainer = {
  hidden: { 
    opacity: 0, 
    y: 60, 
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94], 
      when: "beforeChildren",
      staggerChildren: 0.15, 
      delayChildren: 0.1,
    },
  },
};

export const fadeInUpItem = {
  hidden: { 
    opacity: 0, 
    y: 30,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5, 
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "tween", 
    },
  },
};

export const scaleUpItem = {
  hidden: { 
    opacity: 0, 
    scale: 0.5, 
    transition: {
      duration: 0.2,
      ease: "easeInOut"
    }
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1],
      type: "tween",
    },
  },
};

export const slideInItem = {
  hidden: { 
    opacity: 0, 
    x: 30, 
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94], 
      type: "tween",
      delay: 0.1, 
    },
  },
};


export const faqItemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "tween",
    },
  },
};

export const chevronIconFAQVariants = {
  open: {
    rotate: 180,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  closed: {
    rotate: 0,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const contentFAQVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    y: -10,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
      when: "afterChildren",
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};


