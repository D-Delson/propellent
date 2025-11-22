import styled from 'styled-components';
import { productFeatures } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

const Section = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.sectionSpacing} 24px;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
  align-items: stretch;
`;

const Visual = styled.div`
  border-radius: ${({ theme }) => theme.layout.radius};
  background: radial-gradient(circle at top left, rgba(139, 92, 246, 0.15), transparent),
    ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.muted};
  box-shadow: ${({ theme }) => theme.shadows.floating};
  min-height: 360px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  h4 {
    margin: 0;
    font-size: 1.2rem;
  }

  p {
    color: ${({ theme }) => theme.colors.subtext};
  }
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Feature = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.radius};
  padding: 20px 24px;
  border: 1px solid ${({ theme }) => theme.colors.muted};

  small {
    display: inline-block;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accent};
  }

  h3 {
    margin: 8px 0 6px;
    font-size: 1.3rem;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.subtext};
  }
`;

export const Product = () => (
  <Section id="product">
    <SectionHeading
      eyebrow="Product"
      title="Everything you need to run operations in one canvas"
      description="Replace spreadsheets and disjointed docs with a living system that gives your team clarity, context, and the nudges to stay on track."
    />
    <Layout>
      <Visual>
        <div>
          <h4>Mission control</h4>
          <p>Integrations, automations, and insights live side-by-side.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80"
          alt="Product dashboard"
        />
      </Visual>
      <FeatureList>
        {productFeatures.map((feature) => (
          <Feature key={feature.title}>
            {feature.badge && <small>{feature.badge}</small>}
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
          </Feature>
        ))}
      </FeatureList>
    </Layout>
  </Section>
);

