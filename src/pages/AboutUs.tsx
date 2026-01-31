// import { Typography } from "@mui/material";
// import "../styles/about-us.scss";

// const AboutUs = () => {
//   return (
//     <div
//       className="about-us-page"
//       style={{
//         backdropFilter: "blur(12px)",
//         backgroundColor: "rgba(255, 255, 255, 0.3)",
//         padding: "2rem",
//         borderRadius: "16px",
//       }}
//     >
//       <Typography
//         variant="h2"
//         component="h2"
//         align="center"
//         gutterBottom
//         className="about-us-title"
//       >
//         About Us
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         <strong>Be Sport Smart</strong> is a unique, research-driven program
//         created by a global team of experts — including elite athletes from the
//         U.S., consultants, and programmers — dedicated to helping young
//         individuals discover the sport they are naturally built for.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         At the core of our mission is a system of proprietary formulas based on
//         measurable physical attributes, such as body proportions, growth trends,
//         respiratory capacity, and neuromuscular coordination. These formulas —
//         designed through deep analysis of top athletes and sports science —
//         allow us to forecast physical development up to age 18 and match youth
//         with the sport they are naturally predisposed to succeed in.
//       </Typography>

//       <Typography
//         variant="body1"
//         className="about-us-text"
//         sx={{ fontStyle: "italic" }}
//       >
//         We don’t just guess — we analyze.
//       </Typography>

//       <Typography
//         variant="h4"
//         component="h2"
//         className="about-us-subtitle"
//         style={{ marginTop: "32px" }}
//       >
//         Tested by Experience. Proven by Results.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         Take, for example, two sisters who participated in the Be Sport Smart
//         program. Both explored a wide range of sports growing up — from
//         gymnastics and dance to Aikido, swimming, and track & field. After going
//         through our assessments, the program recommended{" "}
//         <strong>volleyball</strong> for both.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         Today, the older sister is a high school junior with a 4.93 GPA and
//         plays for both her varsity school team and a nationally ranked club team
//         that reached Nationals. She has officially committed to play NCAA
//         Division I volleyball in 2026 with a scholarship.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         The younger sister, now in middle school, competes for the top team in
//         her age group and is known for her instinct, court awareness, and
//         leadership. They now play for rival volleyball clubs — and love to win.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         Whether you're “book smart” or “street smart,” Be Sport Smart helps you
//         find the sport where you’ll thrive.
//       </Typography>

//       <Typography
//         variant="h4"
//         component="h2"
//         className="about-us-subtitle"
//         style={{ marginTop: "32px" }}
//       >
//         Led by Champions
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         Our Head Consultant is the President of the Underwater Sports Federation
//         of Ukraine — a decorated athlete and a world-class coach. A champion and
//         record holder for the USSR and Ukraine, silver medalist of the
//         "Friendship-84" Olympic-alternative Games, and a Merited Coach of
//         Ukraine, he has trained multiple world and European champions in
//         finswimming and freediving, including:
//       </Typography>

//       <ul className="about-us-list">
//         <li>
//           Kateryna Delova — World Champion (2013), European Champion (2008,
//           2012)
//         </li>
//         <li>Kateryna Sadurska — 6× World Champion in freediving (2022–2024)</li>
//         <li>Viktor Repin — Bronze, World Championships in finswimming</li>
//         <li>
//           Anastasiia Maliavina — Silver, European Championships in freediving
//           (2019)
//         </li>
//         <li>
//           Kateryna Vashchenko — Silver, World Championships in freediving (2022)
//         </li>
//         <li>Diana Radchenko — Bronze, World Championships (2022)</li>
//         <li>Artur Artamonov — Bronze, World Open Water Championships (2023)</li>
//         <li>Kseniia Skrypel — Silver, European Championships (2017)</li>
//         <li>
//           Hlib Liashenko — Silver, Junior World & European Championships (2014,
//           2015)
//         </li>
//       </ul>

//       <Typography
//         variant="h4"
//         component="h2"
//         className="about-us-subtitle"
//         style={{ marginTop: "32px" }}
//       >
//         Trusted by Parents. Built for the Future.
//       </Typography>

//       <Typography variant="body1" className="about-us-text">
//         Be Sport Smart is the result of years of research, elite coaching
//         experience, and real-world application. Though some of our youngest team
//         members are still under 18, their dedication, intellect, and passion
//         helped bring this vision to life — supported and guided by world-class
//         professionals and parents who’ve walked the journey before.
//       </Typography>

//       <Typography
//         variant="body1"
//         className="about-us-text"
//         sx={{ fontWeight: 500 }}
//       >
//         We believe every child has potential. We help find where it can shine
//         brightest.
//       </Typography>
//     </div>
//   );
// };

// export default AboutUs;
import { Typography } from "@mui/material";
import "../styles/about-us.scss";

const AboutUs = () => {
  return (
    <div
      className="about-us-page"
      style={{
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        padding: "2rem",
        borderRadius: "16px",
      }}
    >
      <Typography
        variant="h2"
        align="center"
        gutterBottom
        className="about-us-title"
      >
        About Us
      </Typography>

      <Typography variant="body1" className="about-us-text">
        <strong>Primary Mission:</strong> Optimize sport selection for athletes
        ages 8 through 18.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        <strong>Founded by Champions:</strong> BeSportSmart was created by a
        global team of experts – elite athletes, scientists, and programmers –
        to guide aspiring athletes toward their ideal sport.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        To be successful – or even elite – an athlete must possess the right
        combination of physical characteristics required by their sport. Our
        proprietary scoring system blends cutting-edge sports science with
        biological data to recommend the best-fit discipline.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        We analyze height, weight, wingspan, endurance, growth trends,
        neuromuscular coordination, and more to generate accurate predictions.
        This system has been refined for over a decade.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        Our Head Consultant is a world-class coach, former USSR national team
        member, and has coached nine European and World champions.
      </Typography>

      <Typography
        variant="h4"
        className="about-us-subtitle"
        style={{ marginTop: "32px" }}
      >
        Collegiate Sports We Support
      </Typography>

      <div className="about-us-columns">
        <div>
          <Typography variant="subtitle1">
            <strong>Women:</strong>
          </Typography>
          <ol className="about-us-list">
            <li>Acrobatics and Tumbling</li>
            <li>Archery</li>
            <li>Badminton</li>
            <li>Basketball</li>
            <li>Bowling</li>
            <li>Diving</li>
            <li>Equestrian/Horseback</li>
            <li>Fencing</li>
            <li>Field Hockey</li>
            <li>Golf</li>
            <li>Gymnastics</li>
            <li>Ice Hockey</li>
            <li>Lacrosse</li>
            <li>Riflery</li>
            <li>Rowing</li>
            <li>Rugby</li>
            <li>Sailing</li>
            <li>Skiing (Nordic)</li>
            <li>Soccer</li>
            <li>Softball</li>
            <li>Squash</li>
            <li>Stunt/Cheer</li>
            <li>Swimming</li>
            <li>Synchronized Swimming</li>
            <li>Team Handball</li>
            <li>Tennis</li>
            <li>Triathlon</li>
            <li>Volleyball</li>
            <li>Water Polo</li>
            <li>Wrestling</li>
          </ol>
        </div>
        <div>
          <Typography variant="subtitle1">
            <strong>Men:</strong>
          </Typography>
          <ol className="about-us-list">
            <li>Baseball</li>
            <li>Basketball</li>
            <li>Bowling</li>
            <li>Diving</li>
            <li>Equestrian/Horseback</li>
            <li>Fencing</li>
            <li>Football</li>
            <li>Golf</li>
            <li>Gymnastics</li>
            <li>Ice Hockey</li>
            <li>Lacrosse</li>
            <li>Riflery</li>
            <li>Rowing</li>
            <li>Rugby</li>
            <li>Sailing</li>
            <li>Skiing (Nordic)</li>
            <li>Soccer</li>
            <li>Squash</li>
            <li>Stunt/Cheer</li>
            <li>Swimming</li>
            <li>Team Handball</li>
            <li>Tennis</li>
            <li>Triathlon</li>
            <li>Volleyball</li>
            <li>Water Polo</li>
            <li>Wrestling</li>
          </ol>
        </div>
      </div>

      <Typography
        variant="h4"
        className="about-us-subtitle"
        style={{ marginTop: "32px" }}
      >
        For Aspiring Champions – A Common Success Story
      </Typography>

      <Typography variant="body1" className="about-us-text">
        Two sisters in the U.S. explored various activities – gymnastics, dance,
        martial arts, horseback riding, swimming, tennis, basketball, and track
        & field – but felt discouraged.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        After taking the BeSportSmart assessment, the system identified{" "}
        <strong>volleyball</strong> as their best-fit sport. At ages 11 and 13,
        they committed to it.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        Three years later, both sisters are thriving. The elder is recruited to
        play NCAA Division 1 volleyball. The younger excels with two elite
        clubs.
      </Typography>

      <Typography variant="body1" className="about-us-text">
        Their confidence, discipline, and sense of purpose have grown immensely.
        They now say they can't imagine doing any other sport.
      </Typography>
    </div>
  );
};

export default AboutUs;
