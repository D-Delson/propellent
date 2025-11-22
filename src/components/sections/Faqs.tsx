import { useState } from 'react';
import styled from 'styled-components';
import { faqs } from '../../data/content';
import { SectionHeading } from '../common/SectionHeading';

const Section = styled.section`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.layout.sectionSpacing} 24px;
`;

const Accordion = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Item = styled.div`
  border-radius: ${({ theme }) => theme.layout.radius};
  border: 1px solid ${({ theme }) => theme.colors.muted};
  background: ${({ theme }) => theme.colors.surface};
  padding: 20px 24px;
  box-shadow: ${({ theme }) => theme.shadows.soft};
`;

const Question = styled.button<{ expanded: boolean }>`
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;

  span {
    transform: rotate(${({ expanded }) => (expanded ? '45deg' : '0deg')});
    transition: transform ${({ theme }) => theme.transitions.default};
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Answer = styled.p<{ expanded: boolean }>`
  max-height: ${({ expanded }) => (expanded ? '500px' : '0px')};
  opacity: ${({ expanded }) => (expanded ? 1 : 0)};
  margin: ${({ expanded }) => (expanded ? '16px 0 0' : '0')};
  color: ${({ theme }) => theme.colors.subtext};
  line-height: 1.6;
  overflow: hidden;
  transition: max-height 300ms ease, opacity 200ms ease;
`;

export const Faqs = () => {
  const [openId, setOpenId] = useState(faqs[0]?.id);

  return (
    <Section id="faqs">
      <SectionHeading
        eyebrow="FAQs"
        title="Still curious?"
        description="If you have questions beyond the list below, reach out and our team will share a personalized walkthrough."
        align="center"
      />
      <Accordion>
        {faqs.map((faq) => {
          const expanded = openId === faq.id;
          return (
            <Item key={faq.id}>
              <Question expanded={expanded} onClick={() => setOpenId(expanded ? '' : faq.id)}>
                {faq.question}
                <span>+</span>
              </Question>
              <Answer expanded={expanded}>{faq.answer}</Answer>
            </Item>
          );
        })}
      </Accordion>
    </Section>
  );
};

