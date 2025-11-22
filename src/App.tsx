import styled from 'styled-components';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Benefits } from './components/sections/Benefits';
import { Product } from './components/sections/Product';
import { Testimonials } from './components/sections/Testimonials';
import { Faqs } from './components/sections/Faqs';
import { Footer } from './components/layout/Footer';

const Page = styled.main`
  background: linear-gradient(180deg, #fcfcff 0%, #f5f6fb 50%, #f9fafb 100%);
`;

function App() {
  return (
    <>
      <Navbar />
      <Page>
        <Hero />
        <Benefits />
        <Product />
        <Testimonials />
        <Faqs />
      </Page>
      <Footer />
    </>
  );
}

export default App;
