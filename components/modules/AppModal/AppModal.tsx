import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from 'contexts/AppContext';
import { motionTransition } from '@/utils/index';
import styles from './AppModal.module.scss'

const AppModal:React.FC = () => {

    const { modal, setModal } = useAppContext();

    return (
        <AnimatePresence>
        { modal && 
        <motion.div 
        className={styles.AppModal}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={motionTransition("fast")}
        onClick={()=>setModal(false)}
        >
            <motion.div
            initial={{opacity: 0, scale: .96, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: .98, y: 8, transition: motionTransition("fast")}}
            transition={motionTransition("base")}
            >
                <div onClick={(e)=>e.stopPropagation()}>
                    {modal}
                </div>
            </motion.div>
        </motion.div>
        }
        </AnimatePresence>
    )
}

export default AppModal;
