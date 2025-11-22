import styled from 'styled-components';
import { Button } from '../common/Button';
import { heroStats } from '../../data/content';
import { UpdatesBanner } from './UpdatesBanner';

const Section = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 80px 24px 120px;
  text-align: center;
`;

const Heading = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.8rem, 6vw, 4.5rem);
  line-height: 1.05;
  margin: 0 auto 20px;

  span {
    position: relative;
    z-index: 1;

    &::after {
      content: '';
      position: absolute;
      left: -6px;
      right: -6px;
      bottom: 0;
      height: 18px;
      background: rgba(139, 92, 246, 0.25);
      z-index: -1;
    }
  }
`;

const Lead = styled.p`
  color: ${({ theme }) => theme.colors.subtext};
  font-size: 1.2rem;
  max-width: 720px;
  margin: 0 auto 36px;
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 48px;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 48px;
  text-align: left;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.radius};
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.colors.muted};
  box-shadow: ${({ theme }) => theme.shadows.soft};

  strong {
    font-size: 2rem;
    font-family: ${({ theme }) => theme.fonts.heading};
  }

  span {
    display: block;
    margin-top: 6px;
    color: ${({ theme }) => theme.colors.subtext};
  }
`;

export const Hero = () => (
  <Section>
    <UpdatesBanner />
    <Heading>
      Ease your mind on <span>business operations.</span>
    </Heading>
    <Lead>
      From intuitive task management to advanced data analytics, Propellent equips you with the
      workflows you need to thrive in today&apos;s competitive business landscape.
    </Lead>
    <Actions>
      <Button href="#benefits">Explore benefits</Button>
      <Button href="#product" variant="secondary">
        See product tour
      </Button>
    </Actions>
    <Stats>
      {heroStats.map((stat) => (
        <StatCard key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </StatCard>
      ))}
    </Stats>
  </Section>
);

