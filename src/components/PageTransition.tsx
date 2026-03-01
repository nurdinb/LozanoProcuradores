import { motion, type Transition } from 'framer-motion';
import type { ReactNode } from 'react';

interface PageTransitionProps {
    children: ReactNode;
}

const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
};

const pageTransition: Transition = {
    duration: 0.4,
    ease: [0.42, 0, 0.58, 1], // Equivalent to easeInOut
};

export default function PageTransition({ children }: PageTransitionProps) {
    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
            className="w-full flex-grow flex flex-col"
        >
            {children}
        </motion.div>
    );
}
