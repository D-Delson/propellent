import styled from 'styled-components';
import { testimonials } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

const Section = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.sectionSpacing} 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
`;

const Card = styled.blockquote`
  margin: 0;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.layout.radius};
  border: 1px solid ${({ theme }) => theme.colors.muted};
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 280px;
  box-shadow: ${({ theme }) => theme.shadows.soft};

  p {
    margin: 0;
    font-size: 1.05rem;
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.6;
  }
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    display: block;
  }

  small {
    color: ${({ theme }) => theme.colors.subtext};
  }
`;

export const Testimonials = () => (
  <Section id="testimonials">
    <SectionHeading
      eyebrow="Testimonials"
      title="Loved by operators that obsess over leverage"
      description="Ops, BizOps, and Chief of Staff teams use Propellent to stay aligned, automate the tedious, and broadcast clarity to leadership."
    />
    <Grid>
      {testimonials.map((testimonial) => (
        <Card key={testimonial.author}>
          <p>“{testimonial.quote}”</p>
          <Author>
            <img src={testimonial.avatar} alt={testimonial.author} />
            <div>
              <span>{testimonial.author}</span>
              <small>{testimonial.role}</small>
            </div>
          </Author>
        </Card>
      ))}
    </Grid>
  </Section>
);

