import styled from 'styled-components';

interface BadgeProps {
  label: string;
  tone?: 'accent' | 'neutral';
}

const Pill = styled.span<{ tone: 'accent' | 'neutral' }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 999px;
  padding: 6px 14px;
  background: ${({ theme, tone }) =>
    tone === 'accent' ? theme.colors.highlight : theme.colors.surface};
  color: ${({ tone, theme }) =>
    tone === 'accent' ? theme.colors.text : theme.colors.subtext};
  border: ${({ tone, theme }) =>
    tone === 'accent' ? 'none' : `1px solid ${theme.colors.border}`};
`;

export const Badge = ({ label, tone = 'neutral' }: BadgeProps) => (
  <Pill tone={tone}>{label}</Pill>
);

