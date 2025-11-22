import { ReactNode } from 'react';
import styled, { css } from 'styled-components';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  href?: string;
}

const baseStyles = css`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 14px 28px;
  border: none;
  cursor: pointer;
  transition: transform ${({ theme }) => theme.transitions.default},
    box-shadow ${({ theme }) => theme.transitions.default},
    background ${({ theme }) => theme.transitions.default},
    color ${({ theme }) => theme.transitions.default};
  text-decoration: none;
  will-change: transform;

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.highlight};
    outline-offset: 2px;
  }
`;

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;
    box-shadow: ${({ theme }) => theme.shadows.soft};

    &:hover {
      background: ${({ theme }) => theme.colors.accentAlt};
    }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.text};
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    padding-left: 0;
    padding-right: 0;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  `,
};

const StyledButton = styled.a<{ variant: Variant }>`
  ${baseStyles}
  ${({ variant }) => variants[variant]}
`;

export const Button = ({ children, variant = 'primary', icon, href = '#' }: ButtonProps) => (
  <StyledButton variant={variant} href={href}>
    {children}
    {icon}
  </StyledButton>
);

