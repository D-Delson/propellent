import styled from 'styled-components';
import { Badge } from '../common/Badge';

const Wrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 16px;
  border-radius: 999px;
  padding: 10px 18px 10px 10px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.subtext};
  margin-bottom: 24px;
`;

const Arrow = styled.span`
  font-size: 1.1rem;
`;

export const UpdatesBanner = () => (
  <Wrapper>
    <Badge label="Updates" tone="accent" />
    <span>We secured 3M Series B round</span>
    <Arrow>→</Arrow>
  </Wrapper>
);

