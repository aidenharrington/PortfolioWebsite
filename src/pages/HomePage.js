import content from "../content/HomePageContent.json";

import WelcomeBanner from "../components/WelcomeBanner";
import ScrollPrompt from "../components/ScrollPrompt";

import '../App.css';

const paragraphStyle = (isLast) => ({
  fontSize: "1.1rem",
  lineHeight: "1.8",
  color: "#e5e7eb",
  ...(isLast ? {} : { marginBottom: "1.5rem" }),
});

const HomePage = () => {
  const aboutChunks = content.aboutMeSection.chunks;

  return (
    <div className="snap-scroll-container">

      <div className="chunk chunk-welcome">
        <WelcomeBanner />
        <ScrollPrompt />
      </div>

      {aboutChunks.map((chunk, index) => {
        const isFirst = index === 0;
        const isLast = index === aboutChunks.length - 1;

        return (
          <div
            className={isFirst ? "chunk chunk-first" : "chunk"}
            key={`about-me-${index}`}
          >
            {isFirst && <h1 className="page-title">{content.aboutMeSection.title}</h1>}
            <div className="home-page-text-box">
              {chunk.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  style={paragraphStyle(paragraphIndex === chunk.paragraphs.length - 1)}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {!isLast && <ScrollPrompt />}
          </div>
        );
      })}

    </div>
  );
};

export default HomePage;
