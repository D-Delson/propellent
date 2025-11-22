import styled from 'styled-components';
import { Badge } from './Badge';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
}

const Wrapper = styled.header<{ align: 'left' | 'center' }>`
  text-align: ${({ align }) => align};
  max-width: 720px;
  margin: ${({ align }) => (align === 'center' ? '0 auto 56px' : '0 0 48px')};

  h2 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(2.2rem, 4vw, 3rem);
    margin: 20px 0 16px;
    line-height: 1.1;
  }

  p {
    color: ${({ theme }) => theme.colors.subtext};
    font-size: 1.05rem;
    margin: 0;
  }
`;

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) => (
  <Wrapper align={align}>
    <Badge label={eyebrow} tone="neutral" />
    <h2>{title}</h2>
    <p>{description}</p>
  </Wrapper>
);

