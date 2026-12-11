// Navigation: Animated navigation bar with menu, dark mode, and language toggle
import { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { RiMenu4Fill } from 'react-icons/ri';
import { IoClose } from 'react-icons/io5';
import { TbLanguageHiragana } from 'react-icons/tb';
import Button from './include/Button';
import { useAppContext } from '@/context/AppContext';
import AnimatedAnchor from './include/AnimatedAnchor';
import { useLocalization } from '@/hooks/useLocalization';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { slideUpVariants } from '@/lib/animationVariants';

export default function Navigation() {
    const context = useAppContext();
    const [menuOpen, setMenuOpen] = useState(false);
    const { ref, controls } = useScrollAnimation();
    const menuControls = useAnimation();
    const l = useLocalization();

    const openMenu = () => {
        setMenuOpen(true);
        menuControls.start('visible');
    };
    const closeMenu = () => {
        setMenuOpen(false);
        menuControls.start('hidden');
    };

    return (
        <>
            <motion.div
                ref={ref}
                initial="hidden"
                animate={controls}
                variants={slideUpVariants}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <nav className="py-10 mb-12 flex justify-between dark:text-white">
                    <AnimatedAnchor href="./" openInNewTab={false}>
                        <h1 className="text-xl font-bold">KVNJ</h1>
                    </AnimatedAnchor>
                </nav>
            </motion.div>

            <motion.div
                ref={ref}
                className="fixed inset-y-5 right-0 md:right-5 z-50"
                initial="hidden"
                animate={controls}
                variants={slideUpVariants}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <ul>
                    <li>
                        <Button onClick={menuOpen ? closeMenu : openMenu} useStyle={false}>
                            {menuOpen ? (
                                <IoClose className="p-2 cursor-pointer bg-blue-500 dark:bg-blue-400 text-white dark:text-black text-5xl rounded-lg" />
                            ) : (
                                <RiMenu4Fill className="p-2 cursor-pointer bg-blue-500 dark:bg-blue-400 text-white dark:text-black text-5xl rounded-lg" />
                            )}
                        </Button>
                    </li>
                    <li>
                        <Button onClick={() => context.setDarkMode(!context.darkMode)} useStyle={false}>
                            {context.darkMode ? (
                                <FaSun className="p-2 cursor-pointer bg-blue-500 dark:bg-blue-400 text-white dark:text-black text-5xl rounded-lg" />
                            ) : (
                                <FaMoon className="p-2 cursor-pointer bg-blue-500 dark:bg-blue-400 text-white dark:text-black text-5xl rounded-lg" />
                            )}
                        </Button>
                    </li>
                    <li>
                        <Button
                            onClick={() => context.setLanguage(context.language === 'en' ? 'ja' : 'en')}
                            useStyle={false}
                        >
                            <TbLanguageHiragana className="p-2 cursor-pointer bg-blue-500 dark:bg-blue-400 text-white dark:text-black text-5xl rounded-lg" />
                        </Button>
                    </li>
                </ul>
            </motion.div>

            <button
                type="button"
                aria-label={l.menuClose}
                disabled={!menuOpen}
                className="fixed inset-0 z-10 appearance-none border-0 p-0 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out"
                style={{ opacity: menuOpen ? '0.95' : '0', pointerEvents: menuOpen ? 'auto' : 'none' }}
                onClick={closeMenu}
            />
            <motion.div
                className={`fixed inset-y-0 right-0 z-50 w-full bg-white dark:bg-black text-white transform transition-colors duration-500 ease-in-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                initial="hidden"
                animate={menuControls}
                variants={slideUpVariants}
                transition={{ duration: 0.5 }}
                inert={!menuOpen}
                onClick={closeMenu}
            >
                <ul className="text-center mt-12">
                    <li className="mb-12">
                        <AnimatedAnchor href="./" openInNewTab={false}>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-blue-50">KVNJ</h1>
                        </AnimatedAnchor>
                    </li>
                    <motion.li
                        className="mb-8"
                        initial="hidden"
                        animate={menuControls}
                        variants={slideUpVariants}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <AnimatedAnchor
                            className="text-2xl text-gray-900 dark:text-blue-100"
                            href="/portfolio/"
                            openInNewTab={false}
                        >
                            {l.menuPortfolio}
                        </AnimatedAnchor>
                    </motion.li>
                    <motion.li
                        className="mb-8"
                        initial="hidden"
                        animate={menuControls}
                        variants={slideUpVariants}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <AnimatedAnchor
                            className="text-2xl text-gray-900 dark:text-blue-100"
                            href="/articles/"
                            openInNewTab={false}
                        >
                            {l.menuArticles}
                        </AnimatedAnchor>
                    </motion.li>
                </ul>
            </motion.div>
        </>
    );
}
