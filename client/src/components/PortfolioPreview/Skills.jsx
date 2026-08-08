import "./Skills.css";
import { motion } from "framer-motion";

function Skills({ portfolio }) {

  const categories = [
    { title: "Languages", data: portfolio.skills?.languages || [] },
    { title: "Frontend", data: portfolio.skills?.frontend || [] },
    { title: "Backend", data: portfolio.skills?.backend || [] },
    { title: "Database", data: portfolio.skills?.database || [] },
    { title: "Tools", data: portfolio.skills?.tools || [] },
  ];

  return (

    <section className="skills-section">

      <motion.div
        className="section-title"
        initial={{ opacity:0,y:40 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{ duration:.8 }}
        viewport={{ once:true }}
      >
        <span>TECH STACK</span>
        <h2>Skills</h2>
      </motion.div>

      <div className="skills-grid">

        {categories.map((category,index)=>(

          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity:0,y:40 }}
            whileInView={{ opacity:1,y:0 }}
            transition={{ duration:.6,delay:index*.1 }}
            viewport={{ once:true }}
          >

            <h3>{category.title}</h3>

            <div className="skill-tags">

              {category.data.length > 0 ? (

                category.data.map((skill,i)=>(

                  <span key={i}>
                    {skill}
                  </span>

                ))

              ) : (

                <span>Coming Soon</span>

              )}

            </div>

          </motion.div>

        ))}

      </div>

    </section>

  );

}

export default Skills;