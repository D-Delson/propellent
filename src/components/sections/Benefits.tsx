import styled from 'styled-components';
import { benefits } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

const Section = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.sectionSpacing} 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
`;

const Card = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.radius};
  padding: 32px;
  border: 1px solid ${({ theme }) => theme.colors.muted};
  box-shadow: ${({ theme }) => theme.shadows.soft};
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    font-size: 1.4rem;
    margin: 0;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.subtext};
  }
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.text};

    &::before {
      content: '';
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: ${({ theme }) => theme.colors.accent};
    }
  }
`;

const Icon = styled.div`
  font-size: 2rem;
`;

const Badge = styled.span`
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.subtext};
`;

export const Benefits = () => (
  <Section id="benefits">
    <SectionHeading
      eyebrow="Why Propellent"
      title="Benefits that compound efficiency"
      description="Compound your team’s operational leverage with automation, intelligence, and collaborative controls that feel tailored to the way you already work."
    />
    <Grid>
      {benefits.map((benefit) => (
        <Card key={benefit.title}>
          <Icon>{benefit.icon}</Icon>
          <Badge>{benefit.badge}</Badge>
          <h3>{benefit.title}</h3>
          <p>{benefit.description}</p>
          <BulletList>
            {benefit.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </BulletList>
        </Card>
      ))}
    </Grid>
  </Section>
);

