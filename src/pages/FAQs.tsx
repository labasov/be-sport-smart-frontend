import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  // Card,
  Typography,
} from "@mui/material";
import { Button } from "@mui/material";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import React from "react";

import "../styles/faqs.scss";

type FAQ = {
  question: string;
  answer: React.ReactNode;
};

const FAQPage = () => {
  // const faqs: FAQ[] = [
  //   {
  //     question:
  //       "Should a Child or Teen Choose a Sport Recommended by Their Peers or Parents?",
  //     answer: (
  //       <div>
  //         <p>
  //           Sport selection can be influenced by various factors, including peer
  //           and parental recommendations. However, several aspects must be
  //           considered:
  //         </p>
  //         <ul>
  //           <li>
  //             <strong>Sport Selection:</strong> In some countries, coaches scout
  //             talent in schools, while frameworks like Australia’s FTEM
  //             (Foundations, Talent, Elite, Mastery) include talent
  //             identification testing. In the U.S., recruitment often begins in
  //             high school.
  //           </li>
  //           <li>
  //             <strong>Success:</strong> A well-suited sport can boost confidence
  //             and development, but peers and parents may not have the expertise
  //             to assess a child’s abilities accurately.
  //           </li>
  //           <li>
  //             <strong>Price:</strong> Sports require financial investment, and
  //             choosing the wrong one may lead to missed opportunities.
  //           </li>
  //           <li>
  //             <strong>Injuries:</strong> Aligning a sport with a child’s
  //             physical and mental capabilities helps reduce injury risks.
  //           </li>
  //           <li>
  //             <strong>Balancing Act:</strong> It’s crucial for a child to love
  //             the sport, and for the sport to "love" the child back, ensuring a
  //             harmonious fit.
  //           </li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "What Steps Can Parents Take?",
  //     answer: (
  //       <div>
  //         <p>
  //           Parents play a vital role in their child’s sports journey. Key steps
  //           include:
  //         </p>
  //         <ul>
  //           <li>
  //             <strong>Get Expert Advice While Staying Flexible:</strong> Find a
  //             mutual connection between your child and the sport, and remain
  //             open to other options if the fit isn’t right.
  //           </li>
  //           <li>
  //             <strong>
  //               Choose the Right Coaches for Each Stage of Development:
  //             </strong>
  //             <ul>
  //               <li>
  //                 <strong>Fun Phase:</strong> Coaches should focus on enjoyment
  //                 and fundamentals.
  //               </li>
  //               <li>
  //                 <strong>Skillset Phase:</strong> Coaches should enhance skills
  //                 and set strategic objectives.
  //               </li>
  //               <li>
  //                 <strong>Above and Beyond Phase:</strong> Coaches should
  //                 inspire and help develop a vision for success.
  //               </li>
  //             </ul>
  //           </li>
  //           <li>
  //             <strong>Commit:</strong> Dedication and commitment are essential
  //             for above-average performance.
  //           </li>
  //           <li>
  //             <strong>Invest in Private Lessons:</strong> These can accelerate
  //             skill development and prevent bad habits.
  //           </li>
  //           <li>
  //             <strong>Understand The Role:</strong> Parental involvement should
  //             be balanced. Be supportive, cheer at competitions, stay out of
  //             practices, and trust the coach’s process.
  //           </li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "When Is The Best Time to Start Participating In Sports?",
  //     answer: (
  //       <div>
  //         <p>The best time depends on the child’s age and development stage:</p>
  //         <ul>
  //           <li>
  //             <strong>Early Sport Involvement (Before Age 8):</strong> Focus on
  //             fostering a love for physical activity rather than long-term
  //             success.
  //           </li>
  //           <li>
  //             <strong>Age Ranges:</strong>
  //             <ul>
  //               <li>
  //                 <strong>Ages 6–12:</strong> Explore multiple sports to develop
  //                 diverse skills and prevent burnout.
  //               </li>
  //               <li>
  //                 <strong>Ages 13–15:</strong> Narrow the focus to one or two
  //                 sports where interest and aptitude align.
  //               </li>
  //               <li>
  //                 <strong>Age 16+:</strong> Commit to a single sport and refine
  //                 skills.
  //               </li>
  //             </ul>
  //           </li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Should Athletes Retest, and How Often?",
  //     answer: (
  //       <div>
  //         <p>
  //           Retesting ensures alignment with the athlete’s evolving traits and
  //           interests:
  //         </p>
  //         <ul>
  //           <li>
  //             <strong>Trait Progression:</strong> Athletic traits develop
  //             differently for each individual.
  //           </li>
  //           <li>
  //             <strong>Early Maturation vs. Late Bloomers:</strong> Early success
  //             doesn’t guarantee long-term dominance, as late bloomers often
  //             excel later.
  //           </li>
  //           <li>
  //             <strong>Burnout:</strong> Switching sports can prevent giving up
  //             on physical activity altogether.
  //           </li>
  //           <li>
  //             <strong>Multi-Sport Participation:</strong> Encourages cross-sport
  //             skills, reveals hidden talents, and builds confidence.
  //           </li>
  //           <li>
  //             <strong>Recommended Frequency:</strong> Retest every two years
  //             until age 15 or when burnout is suspected.
  //           </li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Why is the list of sports limited?",
  //     answer: (
  //       <div>
  //         <p>
  //           <i>Be Sport Smart</i> focused on including most U.S. collegiate
  //           sports as a starting point, but more to follow. If your preferred
  //           sport isn’t listed, we encourage visiting a club for that sport and
  //           seek guidance from a coach.
  //         </p>
  //       </div>
  //     ),
  //   },
  //   {
  //     question:
  //       "Can an Athlete Earn a College Scholarship after using Be Sport Smart?",
  //     answer: (
  //       <div>
  //         <p>
  //           That’s the goal, but ultimate achievements in any sport depend on
  //           numerous factors, including quality coaching, supportive parenting,
  //           hard work, time commitment, coachability, and athletic abilities,
  //           some of which can’t even be measured. <i>Be Sport Smart</i> offers
  //           research-based recommendations designed to increase chances of
  //           success.
  //         </p>
  //       </div>
  //     ),
  //   },
  //   {
  //     question:
  //       "What If I Don’t Believe Sport Should Be Selected Based On Some Tests?",
  //     answer: (
  //       <div>
  //         <p>
  //           <i>Be Sport Smart</i> encourages users to visit sports clubs for
  //           additional evaluation by coaches. One should not rely solely on
  //           tests and data alone to predict future athletic success; however, it
  //           would be unwise to ignore or dismiss available research, genetics,
  //           and talent precursors at the time when all sports use data and
  //           statistics. You or your child will be competing against those who
  //           used Be Sport Smart to make informed decisions about their sport
  //           choice.
  //         </p>
  //       </div>
  //     ),
  //   },
  // ];
  const faqs: FAQ[] = [
    {
      question:
        "Should a Child or Teen Choose a Sport Recommended by Their Peers or Parents?",
      answer: (
        <div>
          <p>
            Sport selection can be influenced by various factors, including peer
            and parental recommendations. However, several aspects must be
            considered:
          </p>
          <ul>
            <li>
              <strong>Success:</strong> A well-suited sport can boost confidence
              and development, but peers and parents may not have the expertise
              to assess a child’s abilities accurately.
            </li>
            <li>
              <strong>Injuries:</strong> Aligning a sport with a child’s
              physical and mental capabilities helps reduce injury risks.
            </li>
            <li>
              <strong>Price:</strong> Sports require financial investment, and
              choosing the wrong one may lead to missed opportunities.
            </li>
            <li>
              <strong>Mutual Chemistry:</strong> It’s essential for the athlete
              to enjoy the sport, and for the sport to suit the athlete's
              traits.
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "Why is the list of sports limited?",
      answer: (
        <div>
          <p>
            More sports will be added as data analysis is performed. If your
            preferred sport isn’t listed, we encourage visiting a club for that
            sport to seek guidance from coaches.
          </p>
        </div>
      ),
    },
    {
      question: "When Is The Best Time to Start Participating In Sports?",
      answer: (
        <div>
          <p>Consider these developmental stages:</p>
          <ul>
            <li>
              <strong>Before Age 8:</strong> Focus on fostering a love for
              physical activity. Gymnastics and similar sports can support
              flexibility and strength.
            </li>
            <li>
              <strong>Ages 6–12:</strong> Participate in multiple sports to gain
              a broad skillset and avoid burnout.
            </li>
            <li>
              <strong>Ages 13–15:</strong> Narrow down to 1–2 sports showing
              both interest and aptitude.
            </li>
            <li>
              <strong>Age 16+:</strong> Commit to a primary sport and refine
              specific skills.
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "Should Athletes Retest, and How Often?",
      answer: (
        <div>
          <p>
            BeSportSmart recommends retesting every 2 years or when burnout is
            suspected:
          </p>
          <ul>
            <li>
              <strong>Trait Development:</strong> Progress is not linear. Traits
              like coordination and speed evolve differently per athlete.
            </li>
            <li>
              <strong>Early Maturity vs. Late Bloomers:</strong> Early dominance
              may not last; late bloomers often catch up or exceed.
            </li>
            <li>
              <strong>Burnout:</strong> Switching sports may revive motivation
              and reveal hidden talent.
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "How Can Parents Help?",
      answer: (
        <div>
          <ul>
            <li>
              <strong>Get Expert Advice:</strong> Seek guidance and be open to
              sport changes if the fit isn’t right.
            </li>
            <li>
              <strong>Choose the Right Coaches:</strong>
              <ul>
                <li>
                  <strong>Fun Phase:</strong> Emphasize enjoyment and basics.
                </li>
                <li>
                  <strong>Skillset Phase:</strong> Develop techniques and goals.
                </li>
                <li>
                  <strong>Above and Beyond Phase:</strong> Motivate and envision
                  success.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commit:</strong> Success demands consistent effort from
              both parent and child.
            </li>
            <li>
              <strong>Private Lessons:</strong> Help advance skills and prevent
              bad habits.
            </li>
            <li>
              <strong>Healthy Involvement:</strong> Be supportive, avoid
              micromanaging. Let coaches lead training.
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "Why BeSportSmart?",
      answer: (
        <div>
          <p>
            BeSportSmart uses data to help improve sport selection outcomes.
            While success depends on coaching, effort, and traits, ignoring
            available data puts athletes at a disadvantage.
          </p>
          <p>
            Alternatively, visiting clubs and getting evaluated by coaches can
            be helpful, but BeSportSmart provides independent and unbiased
            assessments.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div
      className="faqs-page"
      style={{
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        padding: "2rem",
        borderRadius: "16px",
      }}
    >
      <Typography
        variant="h2"
        // component="h1"
        align="center"
        gutterBottom
        className="faqs-title"
      >
        Frequently Asked Questions
      </Typography>
      {faqs.map((faq, index) => (
        <Accordion
          key={index}
          className="faqs-accordion"
          sx={{
            "&::before": {
              display: "none",
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ArrowDown size={20} />}
            className="faqs-accordion-summary"
          >
            <Typography className="faqs-accordion-title">
              {faq.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails className="faqs-accordion-text">
            {faq.answer}
            <div>
              <p>
                <i>What's the alternative?</i> –{" "}
                <Button
                  variant="contained"
                  size="small"
                  color="primary"
                  href="/evaluation"
                  sx={{
                    color: "black",
                    backgroundColor: "#d7b162",
                    padding: "5px 10px",
                    fontSize: 14,
                    borderRadius: "10px",
                    transition: "transform 0.2s linear",
                    "&:hover": {
                      transform: "scale(1.05)",
                      backgroundColor: "#d7b162",
                    },
                  }}
                >
                  BeSportSmart
                </Button>
              </p>
            </div>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default FAQPage;
