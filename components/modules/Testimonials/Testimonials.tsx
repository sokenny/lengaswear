import { useState } from 'react';
import { TestimonialsType } from 'types';
import { accent } from '@/utils/index';
import { star } from '@/utils/icons';
import styles from './Testimonials.module.scss';

const PAGE_SIZE = 6;

type TestimonialsProps = {
    testimonials: TestimonialsType,
}

const Testimonials:React.FC<TestimonialsProps> = ({testimonials}) => {

    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const visible = testimonials.slice(0, visibleCount);
    const hasMore = visibleCount < testimonials.length;

    return (
        <section className={styles.Testimonials}>
            <div>
                <h3>{accent("¿Qué opinan los que usan *Lengas*?")}</h3>
                <div className={styles.section}>
                    <div className={styles.grid}>
                        {visible.map((testimonial)=>
                            <div className={styles.testimonial} key={testimonial.name}>
                                <div className={styles.stars}>{
                                    [...Array(5)].map((_, i)=>
                                        <div key={i}>{star(20, testimonial.stars>=i+1 ? "gold" : "lightgray")}</div>
                                    )}
                                </div>
                                <div className={styles.quote}>{testimonial.quote}</div>
                                <div className={styles.name}>{testimonial.name}</div>
                                <div className={styles.location}>{testimonial.location}</div>
                            </div>
                        )}
                    </div>
                    {hasMore &&
                        <div className={styles.verMas}>
                            <button type="button" onClick={()=>setVisibleCount(count => count + PAGE_SIZE)}>
                                Ver mas
                            </button>
                        </div>
                    }
                </div>
            </div>
        </section>
    )
}

export default Testimonials;
