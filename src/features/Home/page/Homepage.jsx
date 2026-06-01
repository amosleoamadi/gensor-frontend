import AboutGensler from "../components/AboutGensler";
import Blog from "../components/Blog";
import DialogueSubscribe from "../components/Dialogue";
import FeatureProjects from "../components/FeatureProjects";
import GenHero from "../components/GenHero";
import OtherBlogs from "../components/OtherBlogs";
import Spotlight from "../components/Spotlight";

const Homepage = () => {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <GenHero />
      <Blog />
      <OtherBlogs />
      <AboutGensler />
      <Spotlight />
      <FeatureProjects />
      <DialogueSubscribe />
    </div>
  );
};

export default Homepage;
