import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F8F8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden shadow-card border-4 border-white bg-[#D9DDE0]">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1100&q=80"
                alt="Architectural residential renovation by 614 OHIO SOLUTIONS LLC"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#657C91] font-bold">
              About Us
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#17283C] tracking-tight leading-tight">
              More Than Renovation. A Better Vision for Every Property.
            </h2>
            <p className="text-base text-[#252B32]/80 leading-relaxed">
              614 OHIO SOLUTIONS LLC provides construction, remodeling,
              renovation, and property improvement services across Ohio. From
              interior updates and exterior improvements to larger construction
              projects, the company focuses on helping property owners improve
              the look, functionality, and value of their spaces.
            </p>
            <p className="text-base text-[#252B32]/80 leading-relaxed">
              Alongside construction and remodeling, the company also has an
              interest in real estate investment, bringing a broader perspective
              to property improvement.
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#17283C] text-white text-sm font-bold hover:bg-[#657C91] transition-colors group"
              >
                Request a Free Estimate
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;