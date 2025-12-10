import { Layout } from '../components/layout';
import {
  Hero,
  Manifesto,
  PillarsGrid,
  NewsGrid,
  BenefitsPreview,
  DirectoratesPreview,
} from '../components/sections';

const HomePage = () => {
  return (
    <Layout>
      <Hero />
      <Manifesto />
      <PillarsGrid />
      <BenefitsPreview />
      <DirectoratesPreview />
      <NewsGrid />
    </Layout>
  );
};

export default HomePage;
